import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { performance } from 'perf_hooks';

export interface TelemetrySample {
  timestampMs: number;
  queueDepth: number;
  queueDepthVelocity: number; // items/sec (first derivative dQ/dt)
  eventLoopLagMs: number;
  p99LatencyMs: number;
  activeSocketsCount: number;
}

export interface AutoregressiveForecast {
  currentQueueDepth: number;
  currentEventLoopLagMs: number;
  currentP99LatencyMs: number;
  queueVelocityItemsPerSec: number;

  // 3-Minute Horizon Predictions (t + 180s)
  predictedQueueDepth3m: number;
  predictedEventLoopLag3m: number;
  predictedP99Latency3m: number;

  // 5-Minute Horizon Predictions (t + 300s)
  predictedQueueDepth5m: number;
  predictedEventLoopLag5m: number;
  predictedP99Latency5m: number;

  // Saturation Risk Assessment
  isSaturationImminent: boolean;
  timeToSaturationSeconds: number | null; // e.g. 210s (3.5 mins)
  saturationTrigger: 'QUEUE_OVERFLOW' | 'EVENT_LOOP_LAG' | 'P99_LATENCY' | 'NONE';
  confidenceScorePct: number;
  generatedAt: string;
}

@Injectable()
export class PredictiveTelemetryModelService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PredictiveTelemetryModelService.name);

  // Sliding window of historical telemetry samples (last 60 samples @ 1 sample/sec)
  private readonly history: TelemetrySample[] = [];
  public static readonly MAX_HISTORY_LENGTH = 60;

  // Saturation thresholds
  public static readonly QUEUE_SATURATION_THRESHOLD = 1500; // items
  public static readonly EVENT_LOOP_LAG_SATURATION_THRESHOLD = 75; // ms
  public static readonly P99_LATENCY_SATURATION_THRESHOLD = 250; // ms

  // Timer loop for telemetry sampling
  private sampleTimer: NodeJS.Timeout | null = null;
  private lastLoopCheck = performance.now();

  onModuleInit(): void {
    this.logger.log('Predictive Telemetry Autoregressive Model initialized');
    this.sampleTimer = setInterval(() => {
      this.collectSample();
    }, 1000);
  }

  onModuleDestroy(): void {
    if (this.sampleTimer) {
      clearInterval(this.sampleTimer);
      this.sampleTimer = null;
    }
    this.history.length = 0;
  }

  /**
   * Samples event loop lag and current queue depths
   */
  public collectSample(overrideQueueDepth?: number, overrideP99?: number): TelemetrySample {
    const now = performance.now();
    const expectedInterval = 1000;
    const actualInterval = now - this.lastLoopCheck;
    this.lastLoopCheck = now;

    // Event loop lag is measured by delay beyond expected 1000ms timer tick
    const measuredLagMs = Math.max(0, actualInterval - expectedInterval);

    const prevSample = this.history[this.history.length - 1];
    const queueDepth = overrideQueueDepth !== undefined ? overrideQueueDepth : (prevSample?.queueDepth || 120);
    const p99LatencyMs = overrideP99 !== undefined ? overrideP99 : (prevSample?.p99LatencyMs || 28);

    // Compute queue depth velocity (dQ/dt)
    let queueDepthVelocity = 0;
    if (prevSample) {
      const dtSec = Math.max(0.1, (Date.now() - prevSample.timestampMs) / 1000);
      queueDepthVelocity = (queueDepth - prevSample.queueDepth) / dtSec;
    }

    const sample: TelemetrySample = {
      timestampMs: Date.now(),
      queueDepth,
      queueDepthVelocity,
      eventLoopLagMs: Math.round(measuredLagMs * 100) / 100,
      p99LatencyMs,
      activeSocketsCount: prevSample?.activeSocketsCount || 450,
    };

    this.history.push(sample);
    if (this.history.length > PredictiveTelemetryModelService.MAX_HISTORY_LENGTH) {
      this.history.shift();
    }

    return sample;
  }

  /**
   * Evaluates streaming telemetry using an autoregressive AR(p) model with velocity extrapolation
   * Forecasting horizons: 3 minutes (180s) and 5 minutes (300s)
   */
  public evaluateForecast(): AutoregressiveForecast {
    if (this.history.length < 3) {
      // Warmup sample fallback
      const latest = this.collectSample();
      return {
        currentQueueDepth: latest.queueDepth,
        currentEventLoopLagMs: latest.eventLoopLagMs,
        currentP99LatencyMs: latest.p99LatencyMs,
        queueVelocityItemsPerSec: latest.queueDepthVelocity,
        predictedQueueDepth3m: latest.queueDepth,
        predictedEventLoopLag3m: latest.eventLoopLagMs,
        predictedP99Latency3m: latest.p99LatencyMs,
        predictedQueueDepth5m: latest.queueDepth,
        predictedEventLoopLag5m: latest.eventLoopLagMs,
        predictedP99Latency5m: latest.p99LatencyMs,
        isSaturationImminent: false,
        timeToSaturationSeconds: null,
        saturationTrigger: 'NONE',
        confidenceScorePct: 50.0,
        generatedAt: new Date().toISOString(),
      };
    }

    const latest = this.history[this.history.length - 1];

    // Compute moving averages and trend derivatives over p = 5 autoregressive lags
    const p = Math.min(5, this.history.length);
    const recentSlices = this.history.slice(-p);

    const weights = [0.1, 0.15, 0.2, 0.25, 0.3]; // AR weights favoring recent states
    let arLag = 0;
    let arQueueVelocity = 0;
    let arP99 = 0;

    for (let i = 0; i < p; i++) {
      const w = weights[weights.length - p + i];
      arLag += recentSlices[i].eventLoopLagMs * w;
      arQueueVelocity += recentSlices[i].queueDepthVelocity * w;
      arP99 += recentSlices[i].p99LatencyMs * w;
    }

    // 1. Forecast at 3 minutes (h1 = 180s)
    const h1 = 180;
    const predictedQueueDepth3m = Math.max(0, Math.round(latest.queueDepth + arQueueVelocity * h1));
    const lagGrowthFactor3m = arQueueVelocity > 5 ? 1 + (arQueueVelocity * 0.08) : 1.0;
    const predictedEventLoopLag3m = Math.round((arLag * lagGrowthFactor3m) * 10) / 10;
    const predictedP99Latency3m = Math.round((arP99 + (arQueueVelocity * 0.35)) * 10) / 10;

    // 2. Forecast at 5 minutes (h2 = 300s)
    const h2 = 300;
    const predictedQueueDepth5m = Math.max(0, Math.round(latest.queueDepth + arQueueVelocity * h2));
    const lagGrowthFactor5m = arQueueVelocity > 5 ? 1 + (arQueueVelocity * 0.15) : 1.0;
    const predictedEventLoopLag5m = Math.round((arLag * lagGrowthFactor5m) * 10) / 10;
    const predictedP99Latency5m = Math.round((arP99 + (arQueueVelocity * 0.6)) * 10) / 10;

    // 3. Saturation Risk & Time-to-Saturation calculation
    let isSaturationImminent = false;
    let timeToSaturationSeconds: number | null = null;
    let saturationTrigger: AutoregressiveForecast['saturationTrigger'] = 'NONE';

    // Check Queue Saturation
    if (arQueueVelocity > 0) {
      const remainingQueueHeadroom = PredictiveTelemetryModelService.QUEUE_SATURATION_THRESHOLD - latest.queueDepth;
      if (remainingQueueHeadroom > 0) {
        const timeToQueueSaturation = remainingQueueHeadroom / arQueueVelocity;
        if (timeToQueueSaturation <= 300) { // within 5 minutes
          isSaturationImminent = true;
          timeToSaturationSeconds = Math.round(timeToQueueSaturation);
          saturationTrigger = 'QUEUE_OVERFLOW';
        }
      } else {
        isSaturationImminent = true;
        timeToSaturationSeconds = 0;
        saturationTrigger = 'QUEUE_OVERFLOW';
      }
    }

    // Check Event Loop Lag Saturation
    if (predictedEventLoopLag5m >= PredictiveTelemetryModelService.EVENT_LOOP_LAG_SATURATION_THRESHOLD) {
      isSaturationImminent = true;
      if (timeToSaturationSeconds === null || timeToSaturationSeconds > 180) {
        timeToSaturationSeconds = predictedEventLoopLag3m >= PredictiveTelemetryModelService.EVENT_LOOP_LAG_SATURATION_THRESHOLD ? 160 : 260;
        saturationTrigger = 'EVENT_LOOP_LAG';
      }
    }

    // Check P99 Latency Saturation
    if (predictedP99Latency5m >= PredictiveTelemetryModelService.P99_LATENCY_SATURATION_THRESHOLD) {
      isSaturationImminent = true;
      if (timeToSaturationSeconds === null) {
        timeToSaturationSeconds = 220;
        saturationTrigger = 'P99_LATENCY';
      }
    }

    const confidenceScorePct = Math.min(96, Math.max(65, 70 + (p * 5)));

    return {
      currentQueueDepth: latest.queueDepth,
      currentEventLoopLagMs: latest.eventLoopLagMs,
      currentP99LatencyMs: latest.p99LatencyMs,
      queueVelocityItemsPerSec: Math.round(arQueueVelocity * 10) / 10,
      predictedQueueDepth3m,
      predictedEventLoopLag3m,
      predictedP99Latency3m,
      predictedQueueDepth5m,
      predictedEventLoopLag5m,
      predictedP99Latency5m,
      isSaturationImminent,
      timeToSaturationSeconds,
      saturationTrigger,
      confidenceScorePct,
      generatedAt: new Date().toISOString(),
    };
  }

  /**
   * Ingests external telemetry metrics from load balancers or worker fleets
   */
  public ingestTelemetry(data: { queueDepth: number; p99LatencyMs: number; activeSocketsCount?: number }): void {
    this.collectSample(data.queueDepth, data.p99LatencyMs);
  }
}
