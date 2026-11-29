/**
 * Client-Side Dead-Reckoning & Predictive State Interpolator
 *
 * Employs Hermite cubic spline interpolation, velocity-vector extrapolation,
 * and adaptive jitter-buffered terminal streaming to achieve sub-50ms perceived
 * synchronization for multi-continent competitive coding battles.
 */

export interface CursorStateSample {
  lineNumber: number;
  column: number;
  timestampMs: number;
  velocityLine?: number;
  velocityCol?: number;
}

export interface PredictedCursorPosition {
  lineNumber: number;
  column: number;
  isInterpolated: boolean;
  confidence: number;
}

export interface TerminalChunk {
  streamType: 'stdout' | 'stderr';
  text: string;
  timestampMs: number;
  sequence: number;
}

export class DeadReckoningInterpolator {
  // Cursor history buffer for Hermite curve fitting
  private cursorSamples: CursorStateSample[] = [];
  private currentInterpolatedPos: { lineNumber: number; column: number } = { lineNumber: 1, column: 1 };

  // Adaptive jitter buffer parameters for compiler streams
  private terminalJitterQueue: TerminalChunk[] = [];
  private estimatedRttMs = 35.0;
  private jitterVarianceMs = 4.0;
  private lastFlushTimestamp = 0;

  // Smoothing blend factor alpha: 0.0 (keep current) to 1.0 (instant snap)
  private readonly blendFactorAlpha = 0.35;

  /**
   * Ingests an authoritative cursor update from peer data channel
   */
  public pushAuthoritativeCursor(sample: CursorStateSample): void {
    const n = this.cursorSamples.length;
    if (n > 0) {
      const prev = this.cursorSamples[n - 1];
      const dt = Math.max(1, sample.timestampMs - prev.timestampMs);
      sample.velocityLine = (sample.lineNumber - prev.lineNumber) / dt;
      sample.velocityCol = (sample.column - prev.column) / dt;
    } else {
      sample.velocityLine = 0;
      sample.velocityCol = 0;
    }

    this.cursorSamples.push(sample);
    if (this.cursorSamples.length > 20) {
      this.cursorSamples.shift();
    }
  }

  /**
   * Computes predicted remote cursor position at render timestamp `nowMs`
   * using Hermite cubic spline interpolation and dead-reckoning
   */
  public getInterpolatedCursor(nowMs = performance.now()): PredictedCursorPosition {
    const len = this.cursorSamples.length;
    if (len === 0) {
      return {
        lineNumber: this.currentInterpolatedPos.lineNumber,
        column: this.currentInterpolatedPos.column,
        isInterpolated: false,
        confidence: 1.0,
      };
    }

    if (len === 1) {
      const single = this.cursorSamples[0];
      return {
        lineNumber: single.lineNumber,
        column: single.column,
        isInterpolated: false,
        confidence: 0.9,
      };
    }

    const p0 = this.cursorSamples[len - 2];
    const p1 = this.cursorSamples[len - 1];
    const deltaT = Math.max(1, p1.timestampMs - p0.timestampMs);
    const elapsedSinceLast = nowMs - p1.timestampMs;

    // Within normal packet interval: interpolate between p0 and p1
    if (elapsedSinceLast <= deltaT) {
      const t = Math.min(1.0, Math.max(0.0, elapsedSinceLast / deltaT));
      // Hermite basis functions
      const h00 = 2 * t * t * t - 3 * t * t + 1;
      const h10 = t * t * t - 2 * t * t + t;
      const h01 = -2 * t * t * t + 3 * t * t;
      const h11 = t * t * t - t * t;

      const m0Col = (p0.velocityCol || 0) * deltaT;
      const m1Col = (p1.velocityCol || 0) * deltaT;
      const targetCol = h00 * p0.column + h10 * m0Col + h01 * p1.column + h11 * m1Col;

      const m0Line = (p0.velocityLine || 0) * deltaT;
      const m1Line = (p1.velocityLine || 0) * deltaT;
      const targetLine = h00 * p0.lineNumber + h10 * m0Line + h01 * p1.lineNumber + h11 * m1Line;

      // Exponential blend reconciliation
      this.currentInterpolatedPos.column =
        this.currentInterpolatedPos.column * (1 - this.blendFactorAlpha) + targetCol * this.blendFactorAlpha;
      this.currentInterpolatedPos.lineNumber =
        this.currentInterpolatedPos.lineNumber * (1 - this.blendFactorAlpha) + targetLine * this.blendFactorAlpha;

      return {
        lineNumber: Math.max(1, Math.round(this.currentInterpolatedPos.lineNumber)),
        column: Math.max(1, Math.round(this.currentInterpolatedPos.column)),
        isInterpolated: true,
        confidence: 0.95,
      };
    }

    // Packet delayed due to network jitter: Dead-Reckon forward using velocity vector
    // Clamp extrapolation to 200ms to avoid runaway drift
    const clampedExtrapolation = Math.min(200, elapsedSinceLast);
    const deadReckonCol = p1.column + (p1.velocityCol || 0) * clampedExtrapolation;
    const deadReckonLine = p1.lineNumber + (p1.velocityLine || 0) * clampedExtrapolation;

    this.currentInterpolatedPos.column =
      this.currentInterpolatedPos.column * (1 - this.blendFactorAlpha) + deadReckonCol * this.blendFactorAlpha;
    this.currentInterpolatedPos.lineNumber =
      this.currentInterpolatedPos.lineNumber * (1 - this.blendFactorAlpha) + deadReckonLine * this.blendFactorAlpha;

    const confidence = Math.max(0.4, 1.0 - clampedExtrapolation / 200);

    return {
      lineNumber: Math.max(1, Math.round(this.currentInterpolatedPos.lineNumber)),
      column: Math.max(1, Math.round(this.currentInterpolatedPos.column)),
      isInterpolated: true,
      confidence: Number(confidence.toFixed(2)),
    };
  }

  /**
   * Pushes compiler stdout/stderr chunk into the adaptive jitter queue
   */
  public enqueueTerminalChunk(chunk: TerminalChunk): void {
    this.terminalJitterQueue.push(chunk);
    this.terminalJitterQueue.sort((a, b) => a.sequence - b.sequence);
  }

  /**
   * Pops chunks from the adaptive jitter buffer that have satisfied target playout latency
   */
  public dequeuePlayableTerminalChunks(nowMs = performance.now()): TerminalChunk[] {
    // Target playout delay: D_target = clamp(20ms, RTT_mean + 2*sigma_jitter, 60ms)
    const targetDelayMs = Math.min(60, Math.max(20, this.estimatedRttMs + 2 * this.jitterVarianceMs));
    const playable: TerminalChunk[] = [];

    while (this.terminalJitterQueue.length > 0) {
      const candidate = this.terminalJitterQueue[0];
      const age = nowMs - candidate.timestampMs;

      if (age >= targetDelayMs) {
        playable.push(this.terminalJitterQueue.shift()!);
      } else {
        break;
      }
    }

    return playable;
  }

  public updateJitterStats(rttMs: number, jitterMs: number): void {
    this.estimatedRttMs = this.estimatedRttMs * 0.9 + rttMs * 0.1;
    this.jitterVarianceMs = this.jitterVarianceMs * 0.9 + jitterMs * 0.1;
  }

  public reset(): void {
    this.cursorSamples = [];
    this.terminalJitterQueue = [];
    this.currentInterpolatedPos = { lineNumber: 1, column: 1 };
  }
}
