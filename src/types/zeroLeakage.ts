export interface WatermarkIdentity {
    candidateId: string;
    sessionId: string;
    challengeId: string;
    issuedAt: number;
}

export interface HiddenAssertionVector {
    id: string;
    inputs: number[];
    expectedOutput: number;
}

export interface EncryptedAssertionCommitment {
    vectorId: string;
    /** Masked input vector: (input[i] ^ streamMask[i]) + blindingOffset mod 2^32 */
    maskedInputs: number[];
    /** Homomorphic commitment of expected output: (expected * secretMultiplier + salt) mod 2^32 */
    expectedCommitment: number;
    /** Cryptographic MAC over (vectorId || maskedInputs || expectedCommitment) */
    proofTag: string;
}

export interface EphemeralWasmBundle {
    bundleId: string;
    challengeId: string;
    expiresAt: number;
    watermarkedStarterCode: string;
    /** Base64-encoded WebAssembly binary with randomized control-flow flattening */
    wasmBinaryBase64: string;
    /** Flattened state-machine metadata (opaque state IDs only, no plaintext assertions) */
    dispatcherStateCount: number;
    encryptedCommitments: EncryptedAssertionCommitment[];
    watermarkSignature: string;
}

export interface HomomorphicVerificationProof {
    bundleId: string;
    totalVectors: number;
    passedVectors: number;
    verified: boolean;
    executionProofHashes: string[];
    elapsedMs: number;
}

export interface LeakForensicReport {
    traced: boolean;
    verifiedSignature: boolean;
    extractionMethod: 'zero_width_stego' | 'ast_structural_parity' | 'none';
    identity: WatermarkIdentity | null;
    confidence: number;
}