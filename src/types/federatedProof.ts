export type FederatedPlatform = 'github' | 'gitlab' | 'bitbucket' | 'codepulse';

export type ActivityKind = 'commit_push' | 'pr_review' | 'pr_merged';

export interface SignedWebhookEnvelope {
    platform: FederatedPlatform;
    developerId: string;
    developerHandle: string;
    deliveryId: string;
    timestamp: string;
    /** HMAC-SHA256 signature (`sha256=...`) or OAuth bearer proof */
    signature: string;
    eventType: ActivityKind;
    /** Raw upstream webhook payload (source/diff fields are stripped immediately on ingestion) */
    payload: {
        commitHashes?: string[];
        prNumber?: number;
        linesAdded?: number;
        linesDeleted?: number;
        reviewCommentsCount?: number;
        isPrivateRepo?: boolean;
        /** Sensitive fields that MUST NEVER be persisted */
        diffPatch?: string;
        sourceCode?: string;
        repoName?: string;
    };
}

export interface ZeroIpActivityLeaf {
    leafId: string;
    platform: FederatedPlatform;
    eventType: ActivityKind;
    timestamp: string;
    /** Salted commitment of upstream commit/PR ID so raw private repo metadata is never exposed */
    saltedArtifactCommitment: string;
    mergedPrCount: number;
    prReviewsCount: number;
    commitsCount: number;
    netLocDelta: number;
    leafHash: string;
}

export interface MerkleProofStep {
    position: 'left' | 'right';
    hash: string;
}

export interface MerkleInclusionProof {
    leafHash: string;
    leafIndex: number;
    merkleRoot: string;
    auditPath: MerkleProofStep[];
}

export interface LedgerAnchorReceipt {
    ledgerNetwork: 'codepulse-hashchain-v1' | 'polygon-pos-anchor';
    blockHeight: number;
    previousBlockHash: string;
    blockHash: string;
    merkleRoot: string;
    anchoredAt: string;
    txHash: string;
}

export interface ProofOfEngineeringDigest {
    version: 'poea-v1';
    digestId: string;
    developerId: string;
    developerHandle: string;
    issuedAt: string;
    merkleRoot: string;
    leafCount: number;
    aggregatedStats: {
        totalCommits: number;
        totalPrReviews: number;
        totalMergedPrs: number;
        verifiedPlatforms: FederatedPlatform[];
    };
    ledgerAnchor: LedgerAnchorReceipt;
    sampleInclusionProof: MerkleInclusionProof | null;
    cryptographicSignature: string;
    zeroIpAttestation: 'NO_SOURCE_CODE_OR_PRIVATE_REPO_NAMES_STORED';
}