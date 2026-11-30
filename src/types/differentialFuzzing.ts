export type AdversarialCategory =
    | 'symbolic_boundary'
    | 'worst_case_permutation'
    | 'max_recursion_depth'
    | 'multibyte_unicode'
    | 'circular_reference_graph'
    | 'numeric_edge_case';

export interface SymbolicConstraint {
    type: 'numeric_boundary' | 'string_literal' | 'length_threshold' | 'nullish_guard';
    value: number | string | null;
    sourceCompetitor: 'A' | 'B';
}

export interface FuzzVector {
    id: string;
    category: AdversarialCategory;
    description: string;
    args: unknown[];
    hasCircularRefs: boolean;
}

export interface SandboxExecutionMetrics {
    ok: boolean;
    output: unknown;
    serializedOutput: string;
    error: string | null;
    durationMs: number;
    heapDeltaBytes: number;
    timedOut: boolean;
}

export interface VectorDifferentialResult {
    vectorId: string;
    category: AdversarialCategory;
    description: string;
    oracle: SandboxExecutionMetrics;
    competitorA: SandboxExecutionMetrics;
    competitorB: SandboxExecutionMetrics;
    anomalies: Array<{
        competitor: 'A' | 'B';
        type:
        | 'output_mismatch'
        | 'runtime_crash'
        | 'timeout_hang'
        | 'memory_leak'
        | 'algorithmic_inefficiency'
        | 'race_nondeterminism';
        details: string;
    }>;
}

export interface DifferentialFuzzRequest {
    matchId: string;
    entryFunction: string;
    oracleCode: string;
    competitorACode: string;
    competitorBCode: string;
    iterations?: number;
    timeoutMs?: number;
}

export interface DifferentialFuzzReport {
    matchId: string;
    certified: boolean;
    winner: 'A' | 'B' | 'DRAW' | 'DISQUALIFIED_BOTH';
    generatedAt: string;
    symbolicConstraintsExtracted: number;
    totalVectorsExecuted: number;
    competitorASummary: {
        passed: number;
        failed: number;
        avgDurationMs: number;
        maxHeapDeltaBytes: number;
        disqualificationReasons: string[];
    };
    competitorBSummary: {
        passed: number;
        failed: number;
        avgDurationMs: number;
        maxHeapDeltaBytes: number;
        disqualificationReasons: string[];
    };
    counterexamples: VectorDifferentialResult[];
}