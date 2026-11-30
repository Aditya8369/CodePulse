import { NextRequest, NextResponse } from 'next/server';
import {
    ingestSignedFederatedWebhook,
    issueProofOfEngineeringDigest,
    signWebhookEnvelope,
    verifyProofOfEngineeringDigest,
} from '@/lib/federated/federatedAggregator';
import { verifyMerkleInclusionProof } from '@/lib/federated/merkleAccumulator';
import type {
    ProofOfEngineeringDigest,
    SignedWebhookEnvelope,
} from '@/types/federatedProof';

/**
 * GET /api/federated/proof?developerId=...&handle=...
 * Issues a cryptographically signed "Proof of Engineering Activity" (PoEA) digest
 * anchored on the tamper-proof public ledger.
 */
export async function GET(request: NextRequest) {
    try {
        const developerId =
            request.nextUrl.searchParams.get('developerId') || 'dev_abhi_01';
        const handle =
            request.nextUrl.searchParams.get('handle') || 'code-with-abhi';

        const digest = issueProofOfEngineeringDigest(developerId, handle);
        return NextResponse.json(digest, { status: 200 });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to issue PoEA digest';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

/**
 * POST /api/federated/proof
 * - Default: Ingests a signed OAuth/HMAC webhook event without storing private source code.
 * - `action: "simulate_signed_event"`: Signs & ingests a sample cross-platform event for live verification.
 * - `action: "verify_digest"`: Cryptographically verifies an issued PoEA digest & Merkle proof.
 */
export async function POST(request: NextRequest) {
    try {
        const body = (await request.json()) as Record<string, unknown>;

        if (body.action === 'verify_digest' && body.digest) {
            const digest = body.digest as ProofOfEngineeringDigest;
            const status = verifyProofOfEngineeringDigest(digest);
            const merkleValid = digest.sampleInclusionProof
                ? verifyMerkleInclusionProof(digest.sampleInclusionProof)
                : true;
            return NextResponse.json(
                {
                    verified: status.validSignature && status.validLedgerBlock && merkleValid,
                    ...status,
                    validMerkleInclusion: merkleValid,
                },
                { status: 200 }
            );
        }

        if (body.action === 'simulate_signed_event') {
            const unsigned: Omit<SignedWebhookEnvelope, 'signature'> = {
                platform: (body.platform as SignedWebhookEnvelope['platform']) || 'github',
                developerId: String(body.developerId || 'dev_abhi_01'),
                developerHandle: String(body.developerHandle || 'code-with-abhi'),
                deliveryId: `wh_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                timestamp: new Date().toISOString(),
                eventType: (body.eventType as SignedWebhookEnvelope['eventType']) || 'pr_merged',
                payload: {
                    commitHashes: ['9f86d081884c7d659a2feaa0c55ad015a3bf4f1b'],
                    prNumber: 142,
                    linesAdded: 184,
                    linesDeleted: 42,
                    isPrivateRepo: true,
                    // Simulated sensitive source/repo fields that will be immediately stripped
                    repoName: 'proprietary-core-engine',
                    sourceCode: 'const SECRET_ALGO = () => 42;',
                },
            };

            const signedEnvelope: SignedWebhookEnvelope = {
                ...unsigned,
                signature: signWebhookEnvelope(unsigned),
            };

            const ingested = ingestSignedFederatedWebhook(signedEnvelope);
            const digest = issueProofOfEngineeringDigest(
                unsigned.developerId,
                unsigned.developerHandle
            );

            return NextResponse.json({ ingested, digest }, { status: 200 });
        }

        const envelope = body as unknown as SignedWebhookEnvelope;
        const ingested = ingestSignedFederatedWebhook(envelope);
        return NextResponse.json(ingested, { status: 200 });
    } catch (err) {
        const message = err instanceof Error ? err.message : 'Federated webhook ingestion failed';
        const status = message.includes('signature') ? 401 : 400;
        return NextResponse.json({ error: message }, { status });
    }
}