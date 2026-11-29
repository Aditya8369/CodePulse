/**
 * Self-Healing Resiliency Controller Types
 */

export interface AutoregressiveForecast {
  currentQueueDepth: number;
  currentEventLoopLagMs: number;
  currentP99LatencyMs: number;
  queueVelocityItemsPerSec: number;

  predictedQueueDepth3m: number;
  predictedEventLoopLag3m: number;
  predictedP99Latency3m: number;

  predictedQueueDepth5m: number;
  predictedEventLoopLag5m: number;
  predictedP99Latency5m: number;

  isSaturationImminent: boolean;
  timeToSaturationSeconds: number | null;
  saturationTrigger: 'QUEUE_OVERFLOW' | 'EVENT_LOOP_LAG' | 'P99_LATENCY' | 'NONE';
  confidenceScorePct: number;
  generatedAt: string;
}

export interface DeploymentScaleState {
  deploymentName: string;
  currentReplicas: number;
  desiredReplicas: number;
  minReplicas: number;
  maxReplicas: number;
  targetQueuePerReplica: number;
  lastScaleTimestamp: number;
  scaleReason?: string;
  isScalingUp: boolean;
}

export interface AutoscalerEvent {
  eventId: string;
  deploymentName: string;
  action: 'SCALE_UP' | 'SCALE_DOWN' | 'STABILIZED';
  previousReplicas: number;
  newReplicas: number;
  predictedSaturationInSec: number | null;
  triggerMetric: string;
  timestamp: string;
}

export enum PriorityTier {
  TIER_0_BATTLE_SOCKETS = 0,
  TIER_1_USER_INTERACTIVE = 1,
  TIER_2_BACKGROUND_EVAL = 2,
  TIER_3_NON_CRITICAL = 3,
}

export interface LoadSheddingTelemetry {
  currentPressureLevel: 'NOMINAL' | 'ELEVATED' | 'CRITICAL' | 'EMERGENCY';
  activeBattleSocketsProtected: number;
  battleSocketPacketLossPct: 0;
  totalJobsEvaluated: number;
  totalJobsAdmitted: number;
  totalJobsThrottled: number;
  totalJobsDropped: number;
  tierBreakdown: Record<PriorityTier, { admitted: number; throttled: number; dropped: number }>;
}

export interface CanaryPod {
  podId: string;
  podName: string;
  role: 'WORKER_CANARY' | 'BATTLE_CANARY';
  status: 'HEALTHY' | 'EXPERIMENTING' | 'ISOLATED' | 'RECYCLING';
  currentExperiment?: string;
  lastExperimentTimestamp?: number;
  deadlocksCaught: number;
}

export interface DeadlockIncident {
  incidentId: string;
  podName: string;
  cycleDetected: string[];
  detectedAt: string;
  isolationLatencyMs: number;
  actionTaken: string;
  preventedProductionImpact: boolean;
}

export interface CanaryChaosStats {
  activeCanaries: number;
  totalExperimentsRun: number;
  totalDeadlocksPrevented: number;
  canaryIsolationEvents: number;
  averageDeadlockDetectionMs: number;
  canaryPods: CanaryPod[];
}
