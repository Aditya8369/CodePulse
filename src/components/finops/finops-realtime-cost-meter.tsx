'use client';

import * as React from 'react';
import {
  Cpu,
  Database,
  HardDrive,
  Sparkles,
  Zap,
  ShieldAlert,
  AlertTriangle,
  TrendingUp,
  Activity,
  Layers,
  CheckCircle2,
  AlertOctagon,
  Gauge,
  RefreshCw,
  Terminal,
  Server,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import {
  FinOpsCircuitTier,
  TenantCostSummary,
  FinOpsCircuitEvaluation,
  formatMicrocentsToUsd,
  formatCoreNanoseconds,
} from '@/lib/finops/finops-client';

export interface FinOpsRealtimeCostMeterProps {
  tenantId?: string;
  orgId?: string;
  initialSummary?: TenantCostSummary;
  initialCircuitEvaluation?: FinOpsCircuitEvaluation;
  onRefresh?: () => void;
  className?: string;
}

export function FinOpsRealtimeCostMeter({
  tenantId = 'tenant-enterprise-01',
  orgId = 'org-apex-solutions',
  initialSummary,
  initialCircuitEvaluation,
  onRefresh,
  className,
}: FinOpsRealtimeCostMeterProps) {
  // Live simulated telemetry state
  const [summary, setSummary] = React.useState<TenantCostSummary>(() => {
    return (
      initialSummary || {
        tenantId,
        orgId,
        totalCostMicrocents: '41250000000', // $412.50
        totalCostUsd: 412.5,
        categoryBreakdownUsd: {
          CPU_EBPF: 164.2,
          MEMORY_EBPF: 48.75,
          DISK_IO_EBPF: 24.15,
          REDIS_MEMORY: 38.4,
          LLM_TOKENS: 137.0,
        },
        cpuCoreSeconds: 4105.8,
        memoryPeakMb: 384.5,
        diskIoTotalMb: 1240.2,
        redisMemoryMb: 512.0,
        llmTotalTokens: 2845000,
        eventCount: 14820,
      }
    );
  });

  const [evaluation, setEvaluation] = React.useState<FinOpsCircuitEvaluation>(() => {
    return (
      initialCircuitEvaluation || {
        orgId,
        currentSpendUsd: 412.5,
        monthlyBudgetUsd: 500.0,
        burnRatePerDayUsd: 14.8,
        projectedMonthEndSpendUsd: 456.2,
        budgetUtilizationPct: 82.5,
        projectedUtilizationPct: 91.2,
        effectiveTier: 'DOWNGRADE',
        activeMitigations: [
          'Automatic LLM model downgrade: GPT-4o -> Gemini 1.5 Flash',
          'Sandbox micro-VM CPU allocation clamped to 70%',
          'Redis volatile cache TTL compressed by 50%',
        ],
        recommendedModelSku: 'gemini-1-5-flash',
        loadSheddingActive: false,
        rateLimitingActive: false,
      }
    );
  });

  const [isLiveStreaming, setIsLiveStreaming] = React.useState(true);

  // Periodic real-time cost accumulation simulation
  React.useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      setSummary((prev) => {
        const addedCoreNs = BigInt(Math.floor(Math.random() * 80_000_000) + 10_000_000);
        const addedMicrocents = (addedCoreNs * BigInt(1111)) / BigInt(1_000_000);
        const newMicrocents = (BigInt(prev.totalCostMicrocents) + addedMicrocents).toString();
        const newTotalUsd = Number(newMicrocents) / 100_000_000;

        return {
          ...prev,
          totalCostMicrocents: newMicrocents,
          totalCostUsd: Math.round(newTotalUsd * 1000) / 1000,
          cpuCoreSeconds: prev.cpuCoreSeconds + Number(addedCoreNs) / 1_000_000_000,
          eventCount: prev.eventCount + 1,
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  const tierColors: Record<FinOpsCircuitTier, { bg: string; text: string; border: string; label: string }> = {
    NORMAL: {
      bg: 'bg-emerald-950/60 dark:bg-emerald-950/40',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      label: 'Normal (< 75%)',
    },
    ADVISORY: {
      bg: 'bg-blue-950/60 dark:bg-blue-950/40',
      text: 'text-blue-400',
      border: 'border-blue-500/30',
      label: 'Advisory (75% - 85%)',
    },
    DOWNGRADE: {
      bg: 'bg-amber-950/60 dark:bg-amber-950/40',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      label: 'Downgrade Active (85% - 95%)',
    },
    RATE_LIMITED: {
      bg: 'bg-orange-950/60 dark:bg-orange-950/40',
      text: 'text-orange-400',
      border: 'border-orange-500/30',
      label: 'Rate Limited (95% - 100%)',
    },
    LOAD_SHEDDING: {
      bg: 'bg-rose-950/60 dark:bg-rose-950/40',
      text: 'text-rose-400',
      border: 'border-rose-500/30',
      label: 'Load Shedding (>= 100%)',
    },
  };

  const activeColor = tierColors[evaluation.effectiveTier];

  return (
    <div
      data-slot="finops-realtime-cost-meter"
      className={cn(
        'flex flex-col w-full rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 p-4 sm:p-6 lg:p-8 space-y-6 shadow-2xl',
        className,
      )}
    >
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <Gauge className="w-5 h-5 text-indigo-400" />
              <span>Multi-Tenant FinOps Real-Time Cost Meter</span>
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Kernel-level eBPF cgroup accounting probes (<span className="text-indigo-400 font-mono">120ns overhead</span>) correlated into columnar ClickHouse ledger
          </p>
        </div>

        {/* Action Controls & Diagnostic Pill */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge variant="outline" className="border-indigo-500/40 text-indigo-300 font-mono text-[11px] px-2.5 py-1">
            <Terminal className="w-3 h-3 mr-1" />
            cgroup v2: /sys/fs/cgroup/codepulse
          </Badge>

          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsLiveStreaming((prev) => !prev)}
            className="h-8 border-slate-700 text-xs text-slate-300 hover:bg-slate-800"
          >
            <Activity className="w-3.5 h-3.5 mr-1 text-emerald-400" />
            <span>{isLiveStreaming ? 'Streaming Live' : 'Paused'}</span>
          </Button>

          {onRefresh && (
            <Button
              size="sm"
              variant="ghost"
              onClick={onRefresh}
              className="h-8 px-2 text-slate-400 hover:text-slate-100"
            >
              <RefreshCw className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Hero Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Month-To-Date Spend */}
        <Card className="bg-slate-900/60 border-slate-800 text-slate-100 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">Month-To-Date Spend</span>
            <Badge variant="secondary" className="font-mono text-[10px]">
              {tenantId}
            </Badge>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-white">
              ${summary.totalCostUsd.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Budget: ${evaluation.monthlyBudgetUsd.toFixed(0)}
            </span>
          </div>
          <Progress value={evaluation.budgetUtilizationPct} className="h-2 bg-slate-800" />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono pt-1">
            <span>Utilization</span>
            <span className={cn('font-bold', evaluation.budgetUtilizationPct > 85 ? 'text-amber-400' : 'text-emerald-400')}>
              {evaluation.budgetUtilizationPct.toFixed(1)}%
            </span>
          </div>
        </Card>

        {/* Projected Month-End Forecast */}
        <Card className="bg-slate-900/60 border-slate-800 text-slate-100 p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium">Projected Burn Forecast</span>
            <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-black font-mono text-indigo-300">
              ${evaluation.projectedMonthEndSpendUsd.toFixed(2)}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Burn: ${evaluation.burnRatePerDayUsd.toFixed(2)}/day
            </span>
          </div>
          <Progress value={evaluation.projectedUtilizationPct} className="h-2 bg-slate-800" />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono pt-1">
            <span>Projected Month-End</span>
            <span className={cn('font-bold', evaluation.projectedUtilizationPct > 90 ? 'text-rose-400' : 'text-indigo-400')}>
              {evaluation.projectedUtilizationPct.toFixed(1)}%
            </span>
          </div>
        </Card>

        {/* Circuit-Breaker Status Card */}
        <Card className={cn('p-4 space-y-2 border sm:col-span-2', activeColor.bg, activeColor.border)}>
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-white flex items-center gap-1.5">
              <ShieldAlert className={cn('w-4 h-4', activeColor.text)} />
              Predictive FinOps Circuit-Breaker
            </span>
            <Badge variant="outline" className={cn('font-mono font-bold uppercase text-[10px]', activeColor.text, activeColor.border)}>
              {evaluation.effectiveTier}
            </Badge>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-300">
              Threshold Tier: <span className={cn('font-semibold font-mono', activeColor.text)}>{activeColor.label}</span>
            </p>
            <div className="text-[11px] text-slate-400 flex flex-wrap gap-1.5 pt-1">
              {evaluation.activeMitigations.map((mit, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700/60 text-slate-200"
                >
                  <ArrowRight className="w-2.5 h-2.5 mr-1 text-amber-400" />
                  {mit}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Real-time eBPF & Cloud Resource Vector Breakdown */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>eBPF Kernel Probes & Cloud Dimension Breakdown</span>
          </h3>
          <span className="text-[11px] font-mono text-slate-500">
            ClickHouse Columnar Ledger: {summary.eventCount.toLocaleString()} events
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* 1. CPU Core-Nanoseconds */}
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                CPU Core Time
              </span>
              <span className="font-mono text-cyan-400">${summary.categoryBreakdownUsd.CPU_EBPF.toFixed(2)}</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {summary.cpuCoreSeconds.toFixed(1)} core-s
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              eBPF cgroup sched_switch ($0.04/vCPU-hr)
            </p>
          </div>

          {/* 2. Memory Peak (eBPF) */}
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Activity className="w-3.5 h-3.5 text-emerald-400" />
                Peak RAM
              </span>
              <span className="font-mono text-emerald-400">${summary.categoryBreakdownUsd.MEMORY_EBPF.toFixed(2)}</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {summary.memoryPeakMb.toFixed(1)} MB
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              memory.peak high watermark ($0.005/GB-hr)
            </p>
          </div>

          {/* 3. Disk Block I/O (eBPF) */}
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <HardDrive className="w-3.5 h-3.5 text-amber-400" />
                Disk I/O
              </span>
              <span className="font-mono text-amber-400">${summary.categoryBreakdownUsd.DISK_IO_EBPF.toFixed(2)}</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {summary.diskIoTotalMb.toFixed(1)} MB
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              io.stat rbytes/wbytes + IOPS
            </p>
          </div>

          {/* 4. Redis Memory Footprint */}
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Database className="w-3.5 h-3.5 text-rose-400" />
                Redis ZSET
              </span>
              <span className="font-mono text-rose-400">${summary.categoryBreakdownUsd.REDIS_MEMORY.toFixed(2)}</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {summary.redisMemoryMb.toFixed(1)} MB
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Leaderboard ZSET footprint ($0.015/GB-hr)
            </p>
          </div>

          {/* 5. LLM Token Usage */}
          <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                LLM Tokens
              </span>
              <span className="font-mono text-purple-400">${summary.categoryBreakdownUsd.LLM_TOKENS.toFixed(2)}</span>
            </div>
            <div className="text-base font-bold font-mono text-white">
              {(summary.llmTotalTokens / 1000).toFixed(1)}k tokens
            </div>
            <p className="text-[10px] text-slate-500 font-mono">
              Otel baggage correlated SKU rate cards
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinOpsRealtimeCostMeter;
