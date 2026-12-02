export interface V8CallFrame {
    functionName: string;
    scriptId: string;
    url: string;
    lineNumber: number; // 1-based source line
    columnNumber: number;
}

export interface V8HeapProfileNode {
    id: number;
    callFrame: V8CallFrame;
    selfSize: number; // Bytes allocated directly in this frame
    children: V8HeapProfileNode[];
}

export interface V8HeapSamplingProfile {
    head: V8HeapProfileNode;
    samples: Array<{
        size: number;
        nodeId: number;
        ordinal: number;
    }>;
}

export interface EbpfAllocationEvent {
    timestampNs: number;
    pid: number;
    comm: string;
    probeType: 'uprobe_v8_new_space' | 'kprobe_mmap' | 'kprobe_brk' | 'tracepoint_gc';
    bytesAllocated: number;
    bytesFreed: number;
    loopIteration: number;
    gcPauseMs?: number;
    gcType?: 'scavenge' | 'mark_sweep_compact';
    callStack: V8CallFrame[];
}

export interface SandboxMemoryBatch {
    runId: string;
    filePath: string;
    v8Profile?: V8HeapSamplingProfile;
    ebpfEvents: EbpfAllocationEvent[];
}

export interface FlamegraphRect {
    id: string;
    functionName: string;
    url: string;
    lineNumber: number;
    columnNumber: number;
    depth: number;
    x0: number; // Normalized 0.0 -> 1.0 start
    x1: number; // Normalized 0.0 -> 1.0 end
    selfBytes: number;
    totalBytes: number;
    heatRatio: number; // 0.0 -> 1.0 allocation hotspot intensity
}

export interface WaterfallIterationPoint {
    iteration: number;
    allocatedBytes: number;
    freedBytes: number;
    netDeltaBytes: number;
    cumulativeHeapBytes: number;
    gcPauseMs: number;
    gcType: string | null;
}

export type BottleneckKind =
    | 'unbounded_heap_leak'
    | 'hot_loop_allocation'
    | 'gc_thrashing_spike'
    | 'large_buffer_churn';

export interface LineBottleneckDiagnostic {
    id: string;
    kind: BottleneckKind;
    severity: 'critical' | 'high' | 'medium';
    filePath: string;
    functionName: string;
    lineNumber: number;
    columnNumber: number;
    allocatedBytes: number;
    retentionSlopeBytesPerIter: number;
    confidence: number; // 0.0 -> 1.0
    summary: string;
    remediation: string;
}

export interface MemoryProfilerReport {
    runId: string;
    generatedAt: string;
    summary: {
        peakHeapBytes: number;
        totalAllocatedBytes: number;
        totalFreedBytes: number;
        totalGcPauseMs: number;
        iterationsProfiled: number;
    };
    flamegraphRects: FlamegraphRect[];
    waterfallSeries: WaterfallIterationPoint[];
    bottlenecks: LineBottleneckDiagnostic[];
}