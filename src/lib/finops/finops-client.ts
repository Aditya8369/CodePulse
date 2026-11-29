/**
 * Multi-Tenant FinOps Real-Time Cost Meter Client
 */

export type FinOpsCostCategory =
  | 'CPU_EBPF'
  | 'MEMORY_EBPF'
  | 'DISK_IO_EBPF'
  | 'REDIS_MEMORY'
  | 'LLM_TOKENS';

export type FinOpsCircuitTier =
  | 'NORMAL'
  | 'ADVISORY'
  | 'DOWNGRADE'
  | 'RATE_LIMITED'
  | 'LOAD_SHEDDING';

export interface TenantCostSummary {
  tenantId: string;
  orgId: string;
  totalCostMicrocents: string;
  totalCostUsd: number;
  categoryBreakdownUsd: Record<FinOpsCostCategory, number>;
  cpuCoreSeconds: number;
  memoryPeakMb: number;
  diskIoTotalMb: number;
  redisMemoryMb: number;
  llmTotalTokens: number;
  eventCount: number;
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

export interface FinOpsProbeStats {
  activeCgroupsMonitored: number;
  totalSamplesCollected: number;
  totalCpuNanosecondsTracked: string;
  totalDiskReadBytesTracked: string;
  totalDiskWriteBytesTracked: string;
  probeOverheadNanoseconds: number;
}

/**
 * Formats microcents into standard USD string ($X.XXXX)
 */
export function formatMicrocentsToUsd(microcents: bigint | string | number, fractionDigits = 4): string {
  const numeric = typeof microcents === 'bigint' ? Number(microcents) : Number(microcents);
  const usd = numeric / 100_000_000;
  return `$${usd.toFixed(fractionDigits)}`;
}

/**
 * Formats nanoseconds into readable time units (ns, us, ms, s)
 */
export function formatCoreNanoseconds(nanoseconds: number | bigint): string {
  const ns = typeof nanoseconds === 'bigint' ? Number(nanoseconds) : nanoseconds;
  if (ns < 1_000) return `${ns.toFixed(0)} ns`;
  if (ns < 1_000_000) return `${(ns / 1_000).toFixed(2)} µs`;
  if (ns < 1_000_000_000) return `${(ns / 1_000_000).toFixed(2)} ms`;
  return `${(ns / 1_000_000_000).toFixed(3)} core-s`;
}
