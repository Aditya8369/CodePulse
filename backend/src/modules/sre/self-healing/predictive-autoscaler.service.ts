import { Injectable, Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import {
  PredictiveTelemetryModelService,
  AutoregressiveForecast,
} from './predictive-telemetry-model.service';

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

@Injectable()
export class PredictiveAutoscalerService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PredictiveAutoscalerService.name);

  // Managed worker deployments
  private readonly deployments = new Map<string, DeploymentScaleState>([
    [
      'codepulse-worker-fleet',
      {
        deploymentName: 'codepulse-worker-fleet',
        currentReplicas: 4,
        desiredReplicas: 4,
        minReplicas: 4,
        maxReplicas: 32,
        targetQueuePerReplica: 200,
        lastScaleTimestamp: Date.now() - 300_000,
        isScalingUp: false,
      },
    ],
    [
      'codepulse-battle-engine',
      {
        deploymentName: 'codepulse-battle-engine',
        currentReplicas: 6,
        desiredReplicas: 6,
        minReplicas: 6,
        maxReplicas: 48,
        targetQueuePerReplica: 150,
        lastScaleTimestamp: Date.now() - 300_000,
        isScalingUp: false,
      },
    ],
  ]);

  private readonly scalingHistory: AutoscalerEvent[] = [];
  private evaluationTimer: NodeJS.Timeout | null = null;
  public static readonly SCALE_EVALUATION_INTERVAL_MS = 5000;
  public static readonly SCALE_COOLDOWN_MS = 180_000; // 3-minute scale stabilization cooldown

  constructor(private readonly telemetryModel: PredictiveTelemetryModelService) {}

  onModuleInit(): void {
    this.logger.log('Predictive Autoscaler Service initialized with 3-5m saturation lookahead');
    this.evaluationTimer = setInterval(() => {
      this.evaluateAutoscaling();
    }, PredictiveAutoscalerService.SCALE_EVALUATION_INTERVAL_MS);
  }

  onModuleDestroy(): void {
    if (this.evaluationTimer) {
      clearInterval(this.evaluationTimer);
      this.evaluationTimer = null;
    }
  }

  /**
   * Evaluates predictive autoscaling 3 to 5 minutes before saturation occurs
   */
  public evaluateAutoscaling(): AutoscalerEvent[] {
    const forecast = this.telemetryModel.evaluateForecast();
    const events: AutoscalerEvent[] = [];

    // Trigger scaling when saturation is predicted within 3 to 5 minutes (180s - 300s)
    const needsPredictiveScale =
      forecast.isSaturationImminent &&
      forecast.timeToSaturationSeconds !== null &&
      forecast.timeToSaturationSeconds <= 300;

    for (const [name, state] of this.deployments.entries()) {
      const now = Date.now();
      const inCooldown = now - state.lastScaleTimestamp < PredictiveAutoscalerService.SCALE_COOLDOWN_MS;

      if (needsPredictiveScale && !inCooldown) {
        // Calculate desired replicas based on predicted 5-minute queue depth & lag
        const queueScaleRatio = forecast.predictedQueueDepth5m / (state.currentReplicas * state.targetQueuePerReplica);
        const lagScaleRatio = forecast.predictedEventLoopLag5m / 35; // Target lag: 35ms

        const scaleMultiplier = Math.max(queueScaleRatio, lagScaleRatio);

        if (scaleMultiplier > 1.15) {
          const targetReplicas = Math.min(
            state.maxReplicas,
            Math.max(state.currentReplicas + 2, Math.ceil(state.currentReplicas * scaleMultiplier)),
          );

          if (targetReplicas > state.currentReplicas) {
            const event: AutoscalerEvent = {
              eventId: `scale-up-${Date.now()}-${name}`,
              deploymentName: name,
              action: 'SCALE_UP',
              previousReplicas: state.currentReplicas,
              newReplicas: targetReplicas,
              predictedSaturationInSec: forecast.timeToSaturationSeconds,
              triggerMetric: `Predictive saturation in ${forecast.timeToSaturationSeconds}s (${forecast.saturationTrigger}: predicted ${forecast.predictedQueueDepth5m} queue items)`,
              timestamp: new Date().toISOString(),
            };

            state.desiredReplicas = targetReplicas;
            state.currentReplicas = targetReplicas; // In real K8s, reconciles via client-go or KubeClient
            state.lastScaleTimestamp = now;
            state.isScalingUp = true;
            state.scaleReason = event.triggerMetric;

            events.push(event);
            this.scalingHistory.unshift(event);
            if (this.scalingHistory.length > 50) this.scalingHistory.pop();

            this.logger.warn(
              `PROACTIVE HPA TRIGGERED for ${name}: Scaling ${event.previousReplicas} -> ${targetReplicas} replicas (saturation projected in ${forecast.timeToSaturationSeconds}s)`,
            );
          }
        }
      }
    }

    return events;
  }

  public getDeploymentStates(): DeploymentScaleState[] {
    return Array.from(this.deployments.values());
  }

  public getScalingHistory(): AutoscalerEvent[] {
    return this.scalingHistory;
  }
}
