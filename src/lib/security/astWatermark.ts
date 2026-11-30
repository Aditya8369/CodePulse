import crypto from 'node:crypto';
import type { LeakForensicReport, WatermarkIdentity } from '@/types/zeroLeakage';

const ZERO_WIDTH_ZERO = '\u200B'; // Zero-width space -> bit 0
const ZERO_WIDTH_ONE = '\u200C';  // Zero-width non-joiner -> bit 1
const ZERO_WIDTH_GUARD = '\u200D'; // Zero-width joiner -> frame delimiter

function getWatermarkSecret(): string {
    return process.env.CODEPULSE_WATERMARK_SECRET || 'codepulse-ephemeral-ast-stego-key-2026';
}

function signPayload(compactPayload: string): string {
    return crypto
        .createHmac('sha256', getWatermarkSecret())
        .update(compactPayload)
        .digest('hex')
        .slice(0, 16);
}

/**
 * Encode arbitrary UTF-8 string into an invisible zero-width Unicode bit-stream.
 */
function encodeZeroWidth(text: string): string {
    const bytes = Buffer.from(text, 'utf8');
    let bits = '';
    for (const byte of bytes) {
        bits += byte.toString(2).padStart(8, '0');
    }
    const encoded = bits
        .split('')
        .map((b) => (b === '1' ? ZERO_WIDTH_ONE : ZERO_WIDTH_ZERO))
        .join('');
    return `${ZERO_WIDTH_GUARD}${encoded}${ZERO_WIDTH_GUARD}`;
}

function decodeZeroWidth(source: string): string | null {
    const start = source.indexOf(ZERO_WIDTH_GUARD);
    if (start === -1) return null;
    const end = source.indexOf(ZERO_WIDTH_GUARD, start + 1);
    if (end === -1) return null;

    const stream = source.slice(start + 1, end);
    let bits = '';
    for (const ch of stream) {
        if (ch === ZERO_WIDTH_ONE) bits += '1';
        else if (ch === ZERO_WIDTH_ZERO) bits += '0';
    }
    if (bits.length === 0 || bits.length % 8 !== 0) return null;

    const bytes: number[] = [];
    for (let i = 0; i < bits.length; i += 8) {
        bytes.push(parseInt(bits.slice(i, i + 8), 2));
    }
    return Buffer.from(bytes).toString('utf8');
}

/**
 * Compute an 8-bit structural AST parity fingerprint encoded via benign
 * syntactic variants (e.g., `const _k0 = 0;` vs `const _k0 = 0x0;`) that survive
 * copy-paste, whitespace stripping, and OCR screenshots.
 */
function embedStructuralAstBits(source: string, signatureHex: string): string {
    const sigByte = parseInt(signatureHex.slice(0, 2), 16);
    const guards: string[] = [];

    for (let bitIdx = 0; bitIdx < 8; bitIdx++) {
        const bit = (sigByte >> bitIdx) & 1;
        // Bit 1 -> hex literal `0x0`, Bit 0 -> decimal literal `0`
        guards.push(`const __cp_guard_${bitIdx} = ${bit === 1 ? '0x0' : '0'};`);
    }

    return `${guards.join('\n')}\n${source}`;
}

function extractStructuralAstByte(source: string): number | null {
    let reconstructed = 0;
    let foundCount = 0;

    for (let bitIdx = 0; bitIdx < 8; bitIdx++) {
        const regex = new RegExp(`__cp_guard_${bitIdx}\\s*=\\s*(0x0|0)\\b`);
        const match = source.match(regex);
        if (match) {
            foundCount += 1;
            if (match[1] === '0x0') {
                reconstructed |= 1 << bitIdx;
            }
        }
    }

    return foundCount === 8 ? reconstructed : null;
}

/**
 * Embed a cryptographically signed candidate & session watermark invisibly into
 * the challenge AST source code using dual-layer steganography.
 */
export function watermarkChallengeAst(
    sourceCode: string,
    identity: WatermarkIdentity
): { watermarkedCode: string; signature: string } {
    const compact = `${identity.candidateId}|${identity.sessionId}|${identity.challengeId}|${identity.issuedAt}`;
    const signature = signPayload(compact);
    const signedEnvelope = `${compact}#${signature}`;
    const stegoToken = encodeZeroWidth(signedEnvelope);

    // Layer 1: Embed invisible zero-width stream inside the primary header/declaration
    let injected = sourceCode;
    if (injected.includes('\n')) {
        const firstNewline = injected.indexOf('\n');
        injected = `${injected.slice(0, firstNewline)} // ${stegoToken}${injected.slice(firstNewline)}`;
    } else {
        injected = `${injected} // ${stegoToken}`;
    }

    // Layer 2: Embed OCR/formatting-resilient AST literal parity bits
    const watermarkedCode = embedStructuralAstBits(injected, signature);
    return { watermarkedCode, signature };
}

/**
 * Trace any leaked, copied, or OCR-transcribed source code back to the exact
 * candidate session and verify its HMAC-SHA256 cryptographic signature.
 */
export function traceLeakedChallengeSource(
    leakedSnippet: string,
    candidateDirectory: WatermarkIdentity[] = []
): LeakForensicReport {
    // 1. Attempt primary zero-width Unicode steganographic extraction
    const decoded = decodeZeroWidth(leakedSnippet);
    if (decoded && decoded.includes('#')) {
        const [compact, sig] = decoded.split('#');
        const expectedSig = signPayload(compact);
        const parts = compact.split('|');

        if (parts.length === 4 && sig === expectedSig) {
            return {
                traced: true,
                verifiedSignature: true,
                extractionMethod: 'zero_width_stego',
                identity: {
                    candidateId: parts[0],
                    sessionId: parts[1],
                    challengeId: parts[2],
                    issuedAt: Number(parts[3]),
                },
                confidence: 1.0,
            };
        }
    }

    // 2. Fallback: OCR/strip-resistant structural AST parity matching against active sessions
    const extractedByte = extractStructuralAstByte(leakedSnippet);
    if (extractedByte !== null && candidateDirectory.length > 0) {
        for (const candidate of candidateDirectory) {
            const compact = `${candidate.candidateId}|${candidate.sessionId}|${candidate.challengeId}|${candidate.issuedAt}`;
            const expectedSig = signPayload(compact);
            const expectedByte = parseInt(expectedSig.slice(0, 2), 16);

            if (extractedByte === expectedByte) {
                return {
                    traced: true,
                    verifiedSignature: true,
                    extractionMethod: 'ast_structural_parity',
                    identity: candidate,
                    confidence: 0.92,
                };
            }
        }
    }

    return {
        traced: false,
        verifiedSignature: false,
        extractionMethod: 'none',
        identity: null,
        confidence: 0,
    };
}