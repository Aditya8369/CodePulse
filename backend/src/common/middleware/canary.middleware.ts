import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

export type ProgressiveCanaryPhase =
  | 'INIT'
  | 'CANARY_5_PERCENT'
  | 'CANARY_25_PERCENT'
  | 'CANARY_50_PERCENT'
  | 'PROMOTED'
  | 'ROLLED_BACK';

export interface CanaryTelemetryWindow {
  totalRequests: number;
  error5xxCount: number;
  p99LatencyMs: number;
  greenDurationMinutes?: number;
}

export interface CanaryEvaluationOutcome {
  phase: ProgressiveCanaryPhase;
  trafficWeight: number;
  rolledBack: boolean;
  promoted: boolean;
  reason: string;
  observedErrorRate: number;
  observedP99LatencyMs: number;
  evaluatedAt: string;
}

export interface CanaryRoutingResolution {
  track: 'canary' | 'stable';
  reason: 'header_override' | 'cookie_override' | 'weighted_split' | 'canary_inactive';
  bucket: number;
  weight: number;
}

const PHASE_STEPS: Array<{ phase: ProgressiveCanaryPhase; weight: number }> = [
  { phase: 'CANARY_5_PERCENT', weight: 5 },
  { phase: 'CANARY_25_PERCENT', weight: 25 },
  { phase: 'CANARY_50_PERCENT', weight: 50 },
  { phase: 'PROMOTED', weight: 100 },
];

/**
 * Progressive canary traffic splitter & automated Prometheus SLO rollback middleware.
 * Routes deterministic testers via `x-canary-tester: true` header or `cp_canary=1` cookie
 * and splits live traffic progressively (5% -> 25% -> 50% -> 100%) with immediate rollback.
 */
@Injectable()
export class CanaryMiddleware implements NestMiddleware {
  private readonly logger = new Logger(CanaryMiddleware.name);

  private readonly maxErrorRate: number;
  private readonly maxP99LatencyMs: number;
  private readonly stepGreenMinutes: number;

  private phase: ProgressiveCanaryPhase = 'INIT';
  private trafficWeight = 0;
  private accumulatedGreenMinutes = 0;
  private lastEvaluation: CanaryEvaluationOutcome | null = null;

  constructor(
    maxErrorRate = 0.01,
    maxP99LatencyMs = 500,
    stepGreenMinutes = 15,
  ) {
    this.maxErrorRate = maxErrorRate;
    this.maxP99LatencyMs = maxP99LatencyMs;
    this.stepGreenMinutes = stepGreenMinutes;
  }

  /**
   * Starts a canary rollout at 5% traffic weight (95% stable / 5% canary).
   */
  startRollout(): CanaryEvaluationOutcome {
    this.phase = 'CANARY_5_PERCENT';
    this.trafficWeight = 5;
    this.accumulatedGreenMinutes = 0;

    const outcome: CanaryEvaluationOutcome = {
      phase: this.phase,
      trafficWeight: this.trafficWeight,
      rolledBack: false,
      promoted: false,
      reason: 'Canary rollout initialized at 5% traffic weight',
      observedErrorRate: 0,
      observedP99LatencyMs: 0,
      evaluatedAt: new Date().toISOString(),
    };
    this.lastEvaluation = outcome;
    return outcome;
  }

  /**
   * Evaluates Prometheus-style canary telemetry and executes immediate rollback
   * or progressive step-up promotion (5% -> 25% -> 50% -> 100%).
   */
  evaluateTelemetry(window: CanaryTelemetryWindow): CanaryEvaluationOutcome {
    const total = Math.max(1, window.totalRequests);
    const observedErrorRate = window.totalRequests > 0 ? window.error5xxCount / total : 0;
    const observedP99LatencyMs = window.p99LatencyMs;

    if (
      observedErrorRate > this.maxErrorRate ||
      observedP99LatencyMs > this.maxP99LatencyMs
    ) {
      this.phase = 'ROLLED_BACK';
      this.trafficWeight = 0;
      this.accumulatedGreenMinutes = 0;

      const reason =
        observedErrorRate > this.maxErrorRate
          ? `Auto-rollback: 5xx error rate ${(observedErrorRate * 100).toFixed(2)}% exceeded ${(this.maxErrorRate * 100).toFixed(2)}% threshold`
          : `Auto-rollback: p99 latency ${observedP99LatencyMs}ms exceeded ${this.maxP99LatencyMs}ms threshold`;

      this.logger.warn(reason);
      const rollbackOutcome: CanaryEvaluationOutcome = {
        phase: this.phase,
        trafficWeight: 0,
        rolledBack: true,
        promoted: false,
        reason,
        observedErrorRate,
        observedP99LatencyMs,
        evaluatedAt: new Date().toISOString(),
      };
      this.lastEvaluation = rollbackOutcome;
      return rollbackOutcome;
    }

    if (this.phase === 'INIT' || this.phase === 'ROLLED_BACK' || this.phase === 'PROMOTED') {
      const staticOutcome: CanaryEvaluationOutcome = {
        phase: this.phase,
        trafficWeight: this.trafficWeight,
        rolledBack: false,
        promoted: this.phase === 'PROMOTED',
        reason: `Canary remains in phase ${this.phase}`,
        observedErrorRate,
        observedP99LatencyMs,
        evaluatedAt: new Date().toISOString(),
      };
      this.lastEvaluation = staticOutcome;
      return staticOutcome;
    }

    const windowMinutes = window.greenDurationMinutes ?? this.stepGreenMinutes;
    this.accumulatedGreenMinutes += windowMinutes;

    if (this.accumulatedGreenMinutes >= this.stepGreenMinutes) {
      const idx = PHASE_STEPS.findIndex((s) => s.phase === this.phase);
      if (idx >= 0 && idx < PHASE_STEPS.length - 1) {
        const nextStep = PHASE_STEPS[idx + 1];
        this.phase = nextStep.phase;
        this.trafficWeight = nextStep.weight;
        this.accumulatedGreenMinutes = 0;
      }
    }

    const outcome: CanaryEvaluationOutcome = {
      phase: this.phase,
      trafficWeight: this.trafficWeight,
      rolledBack: false,
      promoted: this.phase === 'PROMOTED',
      reason: `Canary healthy in phase ${this.phase} (${this.trafficWeight}% traffic)`,
      observedErrorRate,
      observedP99LatencyMs,
      evaluatedAt: new Date().toISOString(),
    };
    this.lastEvaluation = outcome;
    return outcome;
  }

  /**
   * Deterministically assigns an incoming HTTP request to `canary` or `stable`.
   */
  resolveRequestTrack(req: Partial<Request>): CanaryRoutingResolution {
    const headers = req.headers ?? {};
    const testerHeader = String(headers['x-canary-tester'] ?? '').toLowerCase();
    if (testerHeader === 'true' || testerHeader === '1') {
      return {
        track: 'canary',
        reason: 'header_override',
        bucket: 0,
        weight: this.trafficWeight,
      };
    }

    const cookieHeader = String(headers['cookie'] ?? '');
    if (/(?:^|;\s*)cp_canary=1(?:;|$)/.test(cookieHeader)) {
      return {
        track: 'canary',
        reason: 'cookie_override',
        bucket: 0,
        weight: this.trafficWeight,
      };
    }

    if (this.trafficWeight <= 0) {
      return {
        track: 'stable',
        reason: 'canary_inactive',
        bucket: 99,
        weight: 0,
      };
    }

    const routingKey = String(
      headers['x-request-id'] || req.ip || req.originalUrl || req.url || 'anonymous',
    );
    const bucket = this.hashToBucket(routingKey);

    return {
      track: bucket < this.trafficWeight ? 'canary' : 'stable',
      reason: 'weighted_split',
      bucket,
      weight: this.trafficWeight,
    };
  }

  use(req: Request, res: Response, next: NextFunction): void {
    const decision = this.resolveRequestTrack(req);
    (req as Request & { canaryTrack?: string }).canaryTrack = decision.track;

    if (typeof res.setHeader === 'function') {
      res.setHeader('x-codepulse-release-track', decision.track);
      res.setHeader('x-codepulse-canary-weight', String(decision.weight));
    }
    next();
  }

  getState(): {
    phase: ProgressiveCanaryPhase;
    trafficWeight: number;
    lastEvaluation: CanaryEvaluationOutcome | null;
  } {
    return {
      phase: this.phase,
      trafficWeight: this.trafficWeight,
      lastEvaluation: this.lastEvaluation,
    };
  }

  private hashToBucket(key: string): number {
    let hash = 2166136261;
    for (let i = 0; i < key.length; i++) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0) % 100;
  }
}
