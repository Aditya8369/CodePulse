export type ConceptCategory =
    | 'graphs_trees'
    | 'dynamic_programming'
    | 'concurrency_distributed'
    | 'systems_memory'
    | 'api_architecture'
    | 'security_cryptography';

export interface ConceptTelemetryInput {
    conceptId: string;
    conceptName: string;
    category: ConceptCategory;
    battleWinRate: number; // 0.0 -> 1.0
    battlesPlayed: number;
    avgSolveTimeSec: number;
}

export interface DeveloperTelemetryPayload {
    developerId: string;
    handle: string;
    fullName: string;
    roleTitle: string;
    prReviewThoroughness: number; // 0.0 -> 1.0 (AST comment depth & bug catch rate)
    commitCadencePerWeek: number; // Empirical weekly commit velocity
    debuggingVelocityScore: number; // 0.0 -> 1.0 (mean-time-to-resolution percentile)
    conceptTelemetry: ConceptTelemetryInput[];
}

export interface EnterpriseJobRequisition {
    requisitionId: string;
    companyName: string;
    roleTitle: string;
    requiredConcepts: Array<{
        conceptId: string;
        weight: number; // 0.0 -> 1.0
        minWinRate: number;
    }>;
    minPrThoroughness: number;
    minDebuggingVelocity: number;
}

export interface RadarSkillAxis {
    category: ConceptCategory;
    label: string;
    empiricalScore: number; // 0 -> 100
    gnnInferredScore: number; // 0 -> 100 (includes neighborhood propagation)
}

export interface LatentKnowledgeGap {
    conceptId: string;
    conceptName: string;
    category: ConceptCategory;
    currentScore: number;
    neighborhoodExpectedScore: number;
    gapSeverity: number; // 0 -> 100
    rationale: string;
}

export interface MentorPairingRecommendation {
    mentorId: string;
    mentorHandle: string;
    mentorName: string;
    compatibilityScore: number; // 0 -> 100
    complementaryStrengths: Array<{
        conceptName: string;
        mentorMastery: number;
        menteeMastery: number;
        upliftDelta: number;
    }>;
    cosineAlignment: number;
}

export interface EmpiricalJobMatch {
    requisitionId: string;
    companyName: string;
    roleTitle: string;
    matchScore: number; // 0 -> 100
    gnnEmbeddingSimilarity: number;
    empiricalCriteriaMet: string[];
    empiricalGaps: string[];
}

export interface DeveloperIntelligenceReport {
    developerId: string;
    handle: string;
    fullName: string;
    embedding16d: number[];
    radarAxes: RadarSkillAxis[];
    latentGaps: LatentKnowledgeGap[];
    mentorPairings: MentorPairingRecommendation[];
    jobMatches: EmpiricalJobMatch[];
    graphBackend: 'neo4j' | 'in_memory_fallback';
}