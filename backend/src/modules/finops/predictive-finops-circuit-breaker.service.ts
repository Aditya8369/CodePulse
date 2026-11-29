import { Injectable, Logger } from '@nestjs/common';
import { ClickhouseFinOpsLedgerService } from './clickhouse-finops-ledger.service';

export type FinOpsCircuitTier =
  | 'NORMAL'
  | 'ADVISORY'
  | 'DOWNGRADE'
  | 'RATE_LIMITED'
  | 'LOAD_SHEDDING';

export interface OrgBudgetPolicy {
  orgId: string;
  monthlyBudgetUsd: number;
  advisoryThresholdPct: number; // default 75%
  downgradeThresholdPct: number; // default 85%
  rateLimitThresholdPct: number; // default 95%
  loadShedThresholdPct: number; // default 100%
  billingCycleStartDay: number; // default day 1 of month
}

export interface FinOpsCircuitEvaluation {
  orgId: string;
  currentSpendUsd: number;
  monthlyBudgetUsd: number;
  burnRatePerDayUsd: number;
  projectedMonthEndSpendUsd: number;
  budgetUtilizationPct: number;
  projectedUtilizationPct: number;
  effectiveTier: FinOpsCircuitTier;
  activeMitigations: string[];
  recommendedModelSku?: string;
  loadSheddingActive: boolean;
  rateLimitingActive: boolean;
}

export interface AdmissionVerdict {
  allowed: boolean;
  circuitTier: FinOpsCircuitTier;
  downgradedModel?: string;
  cpuQuotaRatio: number; // 1.0 = 100%, 0.7 = 70% in downgrade tier
  reason?: string;
}

@Injectable()
export class PredictiveFinOpsCircuitBreakerService {
  private readonly logger = new Logger(PredictiveFinOpsCircuitBreakerService.name);

  // Stored org budget policies
  private readonly orgPolicies = new Map<string, OrgBudgetPolicy>();

  constructor(private readonly clickhouseLedger: ClickhouseFinOpsLedgerService) {
    // Default demo policy for standard organization
    this.orgPolicies.set('default-org', {
      orgId: 'default-org',
      monthlyBudgetUsd: 500, // $500 monthly budget default
      advisoryThresholdPct: 75,
      downgradeThresholdPct: 85,
      rateLimitThresholdPct: 95,
      loadShedThresholdPct: 100,
      billingCycleStartDay: 1,
    });
  }

  /**
   * Sets or updates monthly budget policy for an organizational unit
   */
  public setOrgBudget(policy: Partial<OrgBudgetPolicy> & { orgId: string; monthlyBudgetUsd: number }): OrgBudgetPolicy {
    const fullPolicy: OrgBudgetPolicy = {
      advisoryThresholdPct: 75,
      downgradeThresholdPct: 85,
      rateLimitThresholdPct: 95,
      loadShedThresholdPct: 100,
      billingCycleStartDay: 1,
      ...policy,
    };
    this.orgPolicies.set(policy.orgId, fullPolicy);
    this.logger.log(`Updated FinOps budget policy for org ${policy.orgId}: $${policy.monthlyBudgetUsd}/month`);
    return fullPolicy;
  }

  public getOrgPolicy(orgId: string): OrgBudgetPolicy {
    return (
      this.orgPolicies.get(orgId) || {
        orgId,
        monthlyBudgetUsd: 500,
        advisoryThresholdPct: 75,
        downgradeThresholdPct: 85,
        rateLimitThresholdPct: 95,
        loadShedThresholdPct: 100,
        billingCycleStartDay: 1,
      }
    );
  }

  /**
   * Evaluates current and predictive burn-rate for an organizational unit
   */
  public evaluateCircuit(orgId: string): FinOpsCircuitEvaluation {
    const policy = this.getOrgPolicy(orgId);
    const currentSpendUsd = this.clickhouseLedger.getOrgMonthToDateCostUsd(orgId);

    // Compute elapsed and remaining days in monthly cycle
    const now = new Date();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const elapsedDays = Math.max(1, now.getDate());
    const remainingDays = Math.max(0, daysInMonth - elapsedDays);

    const burnRatePerDayUsd = currentSpendUsd / elapsedDays;
    const projectedMonthEndSpendUsd = Math.round((currentSpendUsd + burnRatePerDayUsd * remainingDays) * 100) / 100;

    const actualUtilizationPct = Math.round((currentSpendUsd / policy.monthlyBudgetUsd) * 1000) / 10;
    const projectedUtilizationPct = Math.round((projectedMonthEndSpendUsd / policy.monthlyBudgetUsd) * 1000) / 10;

    // Evaluates highest triggered tier using MAX(current, projected) to act proactively
    const effectivePct = Math.max(actualUtilizationPct, projectedUtilizationPct);

    let effectiveTier: FinOpsCircuitTier = 'NORMAL';
    const activeMitigations: string[] = [];

    if (effectivePct >= policy.loadShedThresholdPct) {
      effectiveTier = 'LOAD_SHEDDING';
      activeMitigations.push('Reject un-whitelisted sandbox executions');
      activeMitigations.push('Drop non-essential asynchronous queue jobs');
      activeMitigations.push('Strict 429 CostLimitExceeded rate enforcement');
    } else if (effectivePct >= policy.rateLimitThresholdPct) {
      effectiveTier = 'RATE_LIMITED';
      activeMitigations.push('Token bucket rate limiting to 20% tenant baseline');
      activeMitigations.push('Queue delayed background analytics');
    } else if (effectivePct >= policy.downgradeThresholdPct) {
      effectiveTier = 'DOWNGRADE';
      activeMitigations.push('Automatic LLM model downgrade: GPT-4o/Claude -> Gemini Flash');
      activeMitigations.push('Sandbox CPU core share clamped to 70%');
      activeMitigations.push('Compress Redis volatile cache TTLs by 50%');
    } else if (effectivePct >= policy.advisoryThresholdPct) {
      effectiveTier = 'ADVISORY';
      activeMitigations.push('FinOps telemetry alert dispatched to Org administrator');
    }

    return {
      orgId,
      currentSpendUsd: Math.round(currentSpendUsd * 100) / 100,
      monthlyBudgetUsd: policy.monthlyBudgetUsd,
      burnRatePerDayUsd: Math.round(burnRatePerDayUsd * 100) / 100,
      projectedMonthEndSpendUsd,
      budgetUtilizationPct: actualUtilizationPct,
      projectedUtilizationPct,
      effectiveTier,
      activeMitigations,
      recommendedModelSku: effectiveTier === 'DOWNGRADE' || effectiveTier === 'RATE_LIMITED' || effectiveTier === 'LOAD_SHEDDING' ? 'gemini-1-5-flash' : undefined,
      loadSheddingActive: effectiveTier === 'LOAD_SHEDDING',
      rateLimitingActive: effectiveTier === 'RATE_LIMITED' || effectiveTier === 'LOAD_SHEDDING',
    };
  }

  /**
   * Evaluates whether an incoming tenant execution should be admitted, downgraded, or shed
   */
  public shouldAdmitExecution(
    orgId: string,
    priority: 'CRITICAL' | 'NORMAL' | 'BATCH' = 'NORMAL',
    requestedModelSku?: string,
  ): AdmissionVerdict {
    const evalResult = this.evaluateCircuit(orgId);

    if (evalResult.effectiveTier === 'LOAD_SHEDDING') {
      // Only critical billing/auth workflows admitted during circuit trip
      if (priority !== 'CRITICAL') {
        return {
          allowed: false,
          circuitTier: 'LOAD_SHEDDING',
          cpuQuotaRatio: 0,
          reason: `Execution rejected: Org ${orgId} has reached 100% monthly budget threshold ($${evalResult.currentSpendUsd} / $${evalResult.monthlyBudgetUsd}). Progressive load shedding active.`,
        };
      }
    }

    if (evalResult.effectiveTier === 'RATE_LIMITED') {
      if (priority === 'BATCH') {
        return {
          allowed: false,
          circuitTier: 'RATE_LIMITED',
          cpuQuotaRatio: 0,
          reason: `Execution deferred: Org ${orgId} is under 95% budget rate-limiting. Batch jobs temporarily queued.`,
        };
      }
    }

    // Downgrade options when in DOWNGRADE tier
    if (evalResult.effectiveTier === 'DOWNGRADE' || evalResult.effectiveTier === 'RATE_LIMITED') {
      const downgraded =
        requestedModelSku && (requestedModelSku === 'gpt-4o' || requestedModelSku === 'claude-3-5-sonnet')
          ? 'gemini-1-5-flash'
          : requestedModelSku;

      return {
        allowed: true,
        circuitTier: evalResult.effectiveTier,
        downgradedModel: downgraded,
        cpuQuotaRatio: 0.7, // 70% CPU allocation
        reason: 'Execution admitted with progressive FinOps downgrades (Gemini Flash substitution, 70% CPU cap)',
      };
    }

    return {
      allowed: true,
      circuitTier: evalResult.effectiveTier,
      cpuQuotaRatio: 1.0,
    };
  }
}
