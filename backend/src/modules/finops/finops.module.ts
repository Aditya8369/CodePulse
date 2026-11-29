import { Module, forwardRef } from '@nestjs/common';
import { FinOpsController } from './finops.controller';
import { EbpfCgroupAccountingService } from './ebpf-cgroup-accounting.service';
import { ClickhouseFinOpsLedgerService } from './clickhouse-finops-ledger.service';
import { OtelBaggageCorrelatorService } from './otel-baggage-correlator.service';
import { PredictiveFinOpsCircuitBreakerService } from './predictive-finops-circuit-breaker.service';
import { AnalyticsModule } from '../analytics/analytics.module';

@Module({
  imports: [forwardRef(() => AnalyticsModule)],
  controllers: [FinOpsController],
  providers: [
    EbpfCgroupAccountingService,
    ClickhouseFinOpsLedgerService,
    OtelBaggageCorrelatorService,
    PredictiveFinOpsCircuitBreakerService,
  ],
  exports: [
    EbpfCgroupAccountingService,
    ClickhouseFinOpsLedgerService,
    OtelBaggageCorrelatorService,
    PredictiveFinOpsCircuitBreakerService,
  ],
})
export class FinOpsModule {}
