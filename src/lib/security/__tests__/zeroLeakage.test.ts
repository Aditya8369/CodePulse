import { describe, expect, it } from 'vitest';
import {
    traceLeakedChallengeSource,
    watermarkChallengeAst,
} from '../astWatermark';
import {
    compileZeroLeakageChallenge,
    verifyInsideHomomorphicWasmBoundary,
} from '../homomorphicBoundary';

describe('CodePulse Zero-Leakage Challenge Compiler & Homomorphic Boundary', () => {
    it('embeds cryptographically signed AST watermarks traceable via both zero-width stego and OCR-safe structural parity', () => {
        const identity = {
            candidateId: 'cand_abhi_99',
            sessionId: 'sess_live_404',
            challengeId: 'chal_graph_dp',
            issuedAt: 1796000000000,
        };

        const starterCode = `export function solveChallenge(x: number): number {\n  return x * x + 3 * x + 7;\n}`;
        const { watermarkedCode } = watermarkChallengeAst(starterCode, identity);

        // 1. Direct copy-paste trace (zero-width Unicode steganography)
        const directTrace = traceLeakedChallengeSource(watermarkedCode, [identity]);
        expect(directTrace.traced).toBe(true);
        expect(directTrace.verifiedSignature).toBe(true);
        expect(directTrace.extractionMethod).toBe('zero_width_stego');
        expect(directTrace.identity?.candidateId).toBe('cand_abhi_99');

        // 2. Simulated screenshot OCR leak where all invisible Unicode characters are stripped
        const ocrStrippedSnippet = watermarkedCode.replace(/[\u200B\u200C\u200D]/g, '');
        const ocrTrace = traceLeakedChallengeSource(ocrStrippedSnippet, [identity]);
        expect(ocrTrace.traced).toBe(true);
        expect(ocrTrace.extractionMethod).toBe('ast_structural_parity');
        expect(ocrTrace.identity?.sessionId).toBe('sess_live_404');
    });

    it('compiles control-flow flattened WASM and verifies homomorphic assertion commitments without exposing plaintext test vectors', async () => {
        const identity = {
            candidateId: 'cand_007',
            sessionId: 'sess_wasm_88',
            challengeId: 'chal_ring_eval',
            issuedAt: Date.now(),
        };

        const hiddenAssertions = [
            { id: 'hidden_1', inputs: [0], expectedOutput: 7 },
            { id: 'hidden_2', inputs: [5], expectedOutput: 47 },
            { id: 'hidden_3', inputs: [12], expectedOutput: 187 },
        ];

        const { bundle, sessionKey } = compileZeroLeakageChallenge({
            starterCode: 'export function kernel(x: number) { return x * x + 3 * x + 7; }',
            identity,
            hiddenAssertions,
        });

        // Verify zero plaintext leakage of hidden expected outputs in serialized bundle
        const serializedBundle = JSON.stringify(bundle);
        expect(serializedBundle).not.toContain('"expectedOutput"');
        expect(serializedBundle).not.toContain('187');

        // Verify WASM binary magic header (\0asm) & custom watermark section ("cp_wm")
        const wasmBytes = Buffer.from(bundle.wasmBinaryBase64, 'base64');
        expect(wasmBytes.subarray(0, 4).toString('binary')).toBe('\0asm');
        expect(wasmBytes.includes(Buffer.from('cp_wm'))).toBe(true);

        // Execute encrypted homomorphic proof inside instantiated WebAssembly binary
        const proof = await verifyInsideHomomorphicWasmBoundary(bundle, sessionKey);
        expect(proof.verified).toBe(true);
        expect(proof.passedVectors).toBe(3);
        expect(proof.executionProofHashes).toHaveLength(3);
    });
});