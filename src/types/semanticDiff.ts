export type SupportedLanguage = 'typescript' | 'tsx' | 'javascript' | 'python' | 'go';

export type MutationCategory = 'cosmetic' | 'semantic';

export type SemanticChangeKind =
    | 'formatting_only'
    | 'comment_update'
    | 'identifier_rename'
    | 'api_contract_change'
    | 'control_flow_alteration'
    | 'complexity_modification'
    | 'symbol_added'
    | 'symbol_removed';

export type RegressionSeverity = 'none' | 'low' | 'medium' | 'high';

export interface CstSymbolProfile {
    name: string;
    normalizedSignature: string;
    rawSignature: string;
    cstHash: string;
    normalizedCstHash: string;
    branchCount: number;
    maxLoopDepth: number;
    returnCount: number;
    nullCheckCount: number;
    asyncBoundary: boolean;
    exported: boolean;
    startLine: number;
    endLine: number;
}

export interface ClassifiedMutation {
    id: string;
    filePath: string;
    symbolName: string;
    category: MutationCategory;
    kind: SemanticChangeKind;
    severity: RegressionSeverity;
    explanation: string;
    beforeSignature?: string;
    afterSignature?: string;
    complexityDelta: {
        beforeDepth: number;
        afterDepth: number;
        beforeBranches: number;
        afterBranches: number;
    };
    regressionWarnings: string[];
}

export interface EvolutionGraphNode {
    id: string;
    label: string;
    filePath: string;
    state: 'unchanged' | 'cosmetic' | 'semantic_safe' | 'regression_risk';
    severity: RegressionSeverity;
    loopDepthAfter: number;
    branchesAfter: number;
    summary: string;
}

export interface EvolutionGraphEdge {
    id: string;
    source: string;
    target: string;
    relation: 'transforms_to' | 'calls' | 'impacts_contract';
    isRegressionPath: boolean;
}

export interface SemanticDiffFileInput {
    filePath: string;
    language?: SupportedLanguage;
    beforeCode: string;
    afterCode: string;
}

export interface SemanticDiffReport {
    generatedAt: string;
    commitTitle: string;
    commitBullets: string[];
    stats: {
        filesAnalyzed: number;
        semanticCount: number;
        cosmeticCount: number;
        highRiskCount: number;
    };
    mutations: ClassifiedMutation[];
    evolutionGraph: {
        nodes: EvolutionGraphNode[];
        edges: EvolutionGraphEdge[];
    };
}