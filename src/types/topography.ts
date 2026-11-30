export interface TopographyPosition {
    x: number;
    y: number;
    z: number;
}

export interface ModuleNode {
    id: string;
    label: string;
    district: string;
    loc: number;
    cyclomaticComplexity: number;
    churn: number;
    coveragePct: number;
    exports: string[];
    dependencies: string[];
    footprint: number;
    elevation: number;
    position: TopographyPosition;
    activeDeveloper: string | null;
    hasTestFailure: boolean;
}

export interface DependencyEdge {
    source: string;
    target: string;
}

export interface TopographyStats {
    totalModules: number;
    totalEdges: number;
    avgComplexity: number;
}

export interface TopographyGraph {
    generatedAt: string;
    stats: TopographyStats;
    nodes: ModuleNode[];
    edges: DependencyEdge[];
}

export interface BlastImpact {
    hop: number;
    intensity: number;
}

export interface LiveTelemetryPayload {
    cursors?: Record<string, string>;
    failedModules?: string[];
}