import { Injectable, Logger, OnModuleInit, OnModuleDestroy, Optional } from '@nestjs/common';
import {
  EbpfCgroupAccountingService,
  CgroupProbeSample,
} from './ebpf-cgroup-accounting.service';
import {
  ClickhouseFinOpsLedgerService,
  FinOpsLedgerEntry,
} from './clickhouse-finops-ledger.service';

export interface OtelBaggageAttributes {
  tenantId: string;
  orgId: string;
  executionId: string;
  billingTier: string;
  serviceName?: string;
  traceId?: string;
  rawBaggageHeader?: string;
}

export interface RedisZsetMemoryEvent {
  tenantId: string;
  orgId: string;
  zsetKey: string;
  allocatedBytes: bigint;
  memberCount: number;
  durationSeconds: number;
  otelTraceId?: string;
}

export interface LlmTokenUsageEvent {
  tenantId: string;
  orgId: string;
  executionId: string;
  modelSku: string;
  promptTokens: number;
  completionTokens: number;
  otelTraceId?: string;
  otelBaggage?: string;
}

// Model SKU Rate Cards (microcents per 1,000,000 tokens)
// 1 USD = 100_000_000 microcents
export const LLM_MODEL_RATE_CARDS: Record<string, { promptPer1M: bigint; completionPer1M: bigint }> = {
  'gpt-4o': {
    promptPer1M: BigInt(250_000_000), // $2.50
    completionPer1M: BigInt(1_000_000_000), // $10.00
  },
  'claude-3-5-sonnet': {
    promptPer1M: BigInt(300_000_000), // $3.00
    completionPer1M: BigInt(1_500_000_000), // $15.00
  },
  'gemini-1-5-flash': {
    promptPer1M: BigInt(7_500_000), // $0.075
    completionPer1M: BigInt(30_000_000), // $0.30
  },
  'deepseek-coder': {
    promptPer1M: BigInt(14_000_000), // $0.14
    completionPer1M: BigInt(28_000_000), // $0.28
  },
  'local-quantized': {
    promptPer1M: BigInt(0),
    completionPer1M: BigInt(0),
  },
};

@Injectable()
export class OtelBaggageCorrelatorService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(OtelBaggageCorrelatorService.name);

  // Rate card conversion factors
  // CPU: $0.040 per core-hour = 1,111 microcents per 10^9 core-nanoseconds
  private static readonly MICROCENT_PER_CORE_NS_X1M = BigInt(1111);
  // Memory: $0.005 per GB-hour = ~1.39 microcents per GB-second
  private static readonly MICROCENT_PER_GB_SEC_X1M = BigInt(139);
  // Redis Memory: $0.015 per GB-hour = ~4.17 microcents per GB-second
  private static readonly REDIS_MICROCENT_PER_GB_SEC_X1M = BigInt(417);

  constructor(
    private readonly ebpfProbeService: EbpfCgroupAccountingService,
    private readonly clickhouseLedger: ClickhouseFinOpsLedgerService,
  ) {}

  onModuleInit(): void {
    this.logger.log('Registering eBPF cgroup accounting probe listener with Otel baggage correlation');
    this.ebpfProbeService.onSample((sample) => {
      this.correlateEbpfSample(sample);
    });
  }

  onModuleDestroy(): void {
    // Teardown handled cleanly
  }

  /**
   * Parses standard W3C Baggage and traceparent headers into structured attributes
   */
  public parseBaggageHeader(
    baggageHeader?: string,
    traceparentHeader?: string,
  ): OtelBaggageAttributes {
    const defaultMeta: OtelBaggageAttributes = {
      tenantId: 'tenant-default',
      orgId: 'org-default',
      executionId: `exec-${Date.now()}`,
      billingTier: 'PRO',
      rawBaggageHeader: baggageHeader,
    };

    if (traceparentHeader) {
      const parts = traceparentHeader.split('-');
      if (parts.length >= 2) {
        defaultMeta.traceId = parts[1];
      }
    }

    if (!baggageHeader) return defaultMeta;

    const pairs = baggageHeader.split(',');
    for (const pair of pairs) {
      const [key, value] = pair.split('=').map((s) => s.trim());
      if (key === 'tenant.id') defaultMeta.tenantId = value;
      else if (key === 'org.id') defaultMeta.orgId = value;
      else if (key === 'execution.id') defaultMeta.executionId = value;
      else if (key === 'billing.tier') defaultMeta.billingTier = value;
      else if (key === 'service.name') defaultMeta.serviceName = value;
    }

    return defaultMeta;
  }

  /**
   * Correlates an eBPF cgroup probe sample with pricing rate cards and writes to ClickHouse ledger
   */
  public correlateEbpfSample(sample: CgroupProbeSample): void {
    const eventTime = new Date();
    const traceId = `trace-${sample.executionId}-${Date.now()}`;
    const baggageStr = `tenant.id=${sample.tenantId},org.id=${sample.orgId},execution.id=${sample.executionId}`;

    // 1. CPU Core-nanosecond cost attribution
    // (cpuCoreNs / 10^9) * 1,111 microcents
    const cpuCostMicrocents = (sample.cpuCoreNanoseconds * OtelBaggageCorrelatorService.MICROCENT_PER_CORE_NS_X1M) / BigInt(1_000_000);

    const cpuEntry: FinOpsLedgerEntry = {
      eventTime,
      orgId: sample.orgId,
      tenantId: sample.tenantId,
      executionId: sample.executionId,
      costCategory: 'CPU_EBPF',
      cpuCoreNanoseconds: sample.cpuCoreNanoseconds,
      memoryPeakBytes: sample.memoryPeakBytes,
      diskReadBytes: BigInt(0),
      diskWriteBytes: BigInt(0),
      redisBytesAllocated: BigInt(0),
      llmPromptTokens: 0,
      llmCompletionTokens: 0,
      llmModelSku: 'none',
      costMicrocents: cpuCostMicrocents,
      otelTraceId: traceId,
      otelBaggage: baggageStr,
    };
    this.clickhouseLedger.recordEntry(cpuEntry);

    // 2. Memory Peak consumption cost attribution (assumed 1-second accounting window)
    const memGb = Number(sample.memoryPeakBytes) / (1024 * 1024 * 1024);
    const memCostMicrocents = BigInt(Math.round(memGb * Number(OtelBaggageCorrelatorService.MICROCENT_PER_GB_SEC_X1M)));

    const memEntry: FinOpsLedgerEntry = {
      eventTime,
      orgId: sample.orgId,
      tenantId: sample.tenantId,
      executionId: sample.executionId,
      costCategory: 'MEMORY_EBPF',
      cpuCoreNanoseconds: BigInt(0),
      memoryPeakBytes: sample.memoryPeakBytes,
      diskReadBytes: BigInt(0),
      diskWriteBytes: BigInt(0),
      redisBytesAllocated: BigInt(0),
      llmPromptTokens: 0,
      llmCompletionTokens: 0,
      llmModelSku: 'none',
      costMicrocents: memCostMicrocents,
      otelTraceId: traceId,
      otelBaggage: baggageStr,
    };
    this.clickhouseLedger.recordEntry(memEntry);

    // 3. Disk I/O cost attribution: IOPS + transferred bytes
    const totalBytesTransferred = sample.diskReadBytes + sample.diskWriteBytes;
    const gbTransferred = Number(totalBytesTransferred) / (1024 * 1024 * 1024);
    // $0.02 / GB = 2,000,000 microcents/GB + $0.08 / 1M IOPS = 8 microcents/100 IOPS
    const diskCostMicrocents = BigInt(Math.round(gbTransferred * 2_000_000 + (sample.diskIops * 8) / 100));

    if (diskCostMicrocents > BigInt(0)) {
      const diskEntry: FinOpsLedgerEntry = {
        eventTime,
        orgId: sample.orgId,
        tenantId: sample.tenantId,
        executionId: sample.executionId,
        costCategory: 'DISK_IO_EBPF',
        cpuCoreNanoseconds: BigInt(0),
        memoryPeakBytes: BigInt(0),
        diskReadBytes: sample.diskReadBytes,
        diskWriteBytes: sample.diskWriteBytes,
        redisBytesAllocated: BigInt(0),
        llmPromptTokens: 0,
        llmCompletionTokens: 0,
        llmModelSku: 'none',
        costMicrocents: diskCostMicrocents,
        otelTraceId: traceId,
        otelBaggage: baggageStr,
      };
      this.clickhouseLedger.recordEntry(diskEntry);
    }
  }

  /**
   * Correlates Redis sorted set memory footprints per tenant
   */
  public correlateRedisFootprint(event: RedisZsetMemoryEvent): void {
    const memGb = Number(event.allocatedBytes) / (1024 * 1024 * 1024);
    const duration = Math.max(1, event.durationSeconds);
    const redisCostMicrocents = BigInt(
      Math.round(memGb * duration * Number(OtelBaggageCorrelatorService.REDIS_MICROCENT_PER_GB_SEC_X1M)),
    );

    const entry: FinOpsLedgerEntry = {
      eventTime: new Date(),
      orgId: event.orgId,
      tenantId: event.tenantId,
      executionId: `redis-zset-${event.zsetKey}`,
      costCategory: 'REDIS_MEMORY',
      cpuCoreNanoseconds: BigInt(0),
      memoryPeakBytes: BigInt(0),
      diskReadBytes: BigInt(0),
      diskWriteBytes: BigInt(0),
      redisBytesAllocated: event.allocatedBytes,
      llmPromptTokens: 0,
      llmCompletionTokens: 0,
      llmModelSku: 'none',
      costMicrocents: redisCostMicrocents,
      otelTraceId: event.otelTraceId || `redis-${Date.now()}`,
      otelBaggage: `tenant.id=${event.tenantId},org.id=${event.orgId}`,
    };

    this.clickhouseLedger.recordEntry(entry);
  }

  /**
   * Correlates LLM token usage via distributed OpenTelemetry baggage into ClickHouse ledger
   */
  public correlateLlmUsage(event: LlmTokenUsageEvent): bigint {
    const rateCard = LLM_MODEL_RATE_CARDS[event.modelSku] || LLM_MODEL_RATE_CARDS['gemini-1-5-flash'];

    const promptMicrocents =
      (BigInt(event.promptTokens) * rateCard.promptPer1M) / BigInt(1_000_000);
    const completionMicrocents =
      (BigInt(event.completionTokens) * rateCard.completionPer1M) / BigInt(1_000_000);
    const totalCostMicrocents = promptMicrocents + completionMicrocents;

    const entry: FinOpsLedgerEntry = {
      eventTime: new Date(),
      orgId: event.orgId,
      tenantId: event.tenantId,
      executionId: event.executionId,
      costCategory: 'LLM_TOKENS',
      cpuCoreNanoseconds: BigInt(0),
      memoryPeakBytes: BigInt(0),
      diskReadBytes: BigInt(0),
      diskWriteBytes: BigInt(0),
      redisBytesAllocated: BigInt(0),
      llmPromptTokens: event.promptTokens,
      llmCompletionTokens: event.completionTokens,
      llmModelSku: event.modelSku,
      costMicrocents: totalCostMicrocents,
      otelTraceId: event.otelTraceId || `llm-${Date.now()}`,
      otelBaggage: event.otelBaggage || `tenant.id=${event.tenantId},org.id=${event.orgId}`,
    };

    this.clickhouseLedger.recordEntry(entry);
    return totalCostMicrocents;
  }
}
