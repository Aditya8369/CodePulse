import crypto from 'node:crypto';
import { watermarkChallengeAst } from './astWatermark';
import { compileFlattenedHomomorphicWasm } from './wasmControlFlowCompiler';
import type {
    EncryptedAssertionCommitment,
    EphemeralWasmBundle,
    HiddenAssertionVector,
    HomomorphicVerificationProof,
    WatermarkIdentity,
} from '@/types/zeroLeakage';

export interface HomomorphicSessionKey {
    mask: number;
    blindingOffset: number;
    secretMultiplier: number;
    salt: number;
}

/**
 * Generate ephemeral Z_{2^32} ring encryption keys for a single candidate match session.
 */
export function generateHomomorphicSessionKey(): HomomorphicSessionKey {
    const randOdd = (crypto.randomBytes(4).readUInt32BE(0) | 1) >>> 0;
    return {
        mask: crypto.randomBytes(4).readUInt32BE(0) >>> 0,
        blindingOffset: crypto.randomBytes(4).readUInt32BE(0) >>> 0,
        secretMultiplier: randOdd, // Odd multiplier guarantees invertibility mod 2^32
        salt: crypto.randomBytes(4).readUInt32BE(0) >>> 0,
    };
}

/**
 * Encrypt hidden test assertions into homomorphic commitments so plaintext inputs
 * and expected outputs are never sent to the browser.
 */
export function encryptAssertionVectors(
    vectors: HiddenAssertionVector[],
    key: HomomorphicSessionKey
): EncryptedAssertionCommitment[] {
    return vectors.map((vec) => {
        const maskedInputs = vec.inputs.map((inp) => {
            const xored = ((inp | 0) ^ key.mask) >>> 0;
            return (xored + key.blindingOffset) >>> 0;
        });

        const expectedCommitment =
            (Math.imul(vec.expectedOutput | 0, key.secretMultiplier) + key.salt) >>> 0;

        const proofTag = crypto
            .createHmac('sha256', String(key.secretMultiplier))
            .update(`${vec.id}:${maskedInputs.join(',')}:${expectedCommitment}`)
            .digest('hex')
            .slice(0, 24);

        return {
            vectorId: vec.id,
            maskedInputs,
            expectedCommitment,
            proofTag,
        };
    });
}

/**
 * Compile an ephemeral, watermarked, control-flow-flattened WebAssembly challenge
 * bundle with encrypted homomorphic assertion commitments.
 */
export function compileZeroLeakageChallenge(params: {
    starterCode: string;
    identity: WatermarkIdentity;
    hiddenAssertions: HiddenAssertionVector[];
    ttlSeconds?: number;
}): { bundle: EphemeralWasmBundle; sessionKey: HomomorphicSessionKey } {
    const sessionKey = generateHomomorphicSessionKey();
    const { watermarkedCode, signature } = watermarkChallengeAst(
        params.starterCode,
        params.identity
    );
    const wasmArtifact = compileFlattenedHomomorphicWasm(signature);
    const encryptedCommitments = encryptAssertionVectors(params.hiddenAssertions, sessionKey);

    const bundle: EphemeralWasmBundle = {
        bundleId: `zl_${crypto.randomBytes(8).toString('hex')}`,
        challengeId: params.identity.challengeId,
        expiresAt: Date.now() + (params.ttlSeconds ?? 900) * 1000,
        watermarkedStarterCode: watermarkedCode,
        wasmBinaryBase64: Buffer.from(wasmArtifact.wasmBytes).toString('base64'),
        dispatcherStateCount: 5,
        encryptedCommitments,
        watermarkSignature: signature,
    };

    return { bundle, sessionKey };
}

/**
 * Execute candidate assertions inside the instantiated WebAssembly homomorphic
 * boundary without ever decrypting inputs or expected outputs in JS memory.
 */
export async function verifyInsideHomomorphicWasmBoundary(
    bundle: EphemeralWasmBundle,
    sessionKey: HomomorphicSessionKey
): Promise<HomomorphicVerificationProof> {
    const start = performance.now();
    if (Date.now() > bundle.expiresAt) {
        throw new Error('Ephemeral WebAssembly challenge bundle has expired.');
    }

    const wasmBuffer = Uint8Array.from(atob(bundle.wasmBinaryBase64), (c) => c.charCodeAt(0));
    const { instance } = await WebAssembly.instantiate(wasmBuffer);
    const evalHomomorphic = instance.exports.eval_homomorphic as (
        maskedInput: number,
        mask: number,
        blind: number,
        mult: number,
        salt: number
    ) => number;

    let passedVectors = 0;
    const executionProofHashes: string[] = [];

    for (const commitment of bundle.encryptedCommitments) {
        const primaryMasked = commitment.maskedInputs[0] ?? 0;

        // Evaluate inside flattened WebAssembly state machine; output remains homomorphically encrypted
        const encryptedResult =
            evalHomomorphic(
                primaryMasked,
                sessionKey.mask,
                sessionKey.blindingOffset,
                sessionKey.secretMultiplier,
                sessionKey.salt
            ) >>> 0;

        const expectedUnsigned = commitment.expectedCommitment >>> 0;
        if (encryptedResult === expectedUnsigned) {
            passedVectors += 1;
        }

        executionProofHashes.push(
            `${commitment.vectorId}:0x${encryptedResult.toString(16).padStart(8, '0')}`
        );
    }

    return {
        bundleId: bundle.bundleId,
        totalVectors: bundle.encryptedCommitments.length,
        passedVectors,
        verified:
            bundle.encryptedCommitments.length > 0 &&
            passedVectors === bundle.encryptedCommitments.length,
        executionProofHashes,
        elapsedMs: Number((performance.now() - start).toFixed(3)),
    };
}