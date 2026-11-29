import { Module } from '@nestjs/common';
import { EbpfMonitorService } from './ebpf-monitor.service';
import { LatencyInjectorService } from './latency-injector.service';
import { ChaosInjectionService } from './chaos-injection.service';
import { DataRetentionReaperService } from './data-retention-reaper.service';

import { SelfHealingController } from './self-healing/self-healing.controller';
import { PredictiveTelemetryModelService } from './self-healing/predictive-telemetry-model.service';
import { PredictiveAutoscalerService } from './self-healing/predictive-autoscaler.service';
import { DynamicPriorityLoadShedderService } from './self-healing/dynamic-priority-load-shedder.service';
import { CanaryChaosDeadlockDetectorService } from './self-healing/canary-chaos-deadlock-detector.service';

@Module({
  controllers: [SelfHealingController],
  providers: [
    EbpfMonitorService,
    LatencyInjectorService,
    ChaosInjectionService,
    DataRetentionReaperService,
    PredictiveTelemetryModelService,
    PredictiveAutoscalerService,
    DynamicPriorityLoadShedderService,
    CanaryChaosDeadlockDetectorService,
  ],
  exports: [
    EbpfMonitorService,
    LatencyInjectorService,
    ChaosInjectionService,
    DataRetentionReaperService,
    PredictiveTelemetryModelService,
    PredictiveAutoscalerService,
    DynamicPriorityLoadShedderService,
    CanaryChaosDeadlockDetectorService,
  ],
})
export class SreModule {}
