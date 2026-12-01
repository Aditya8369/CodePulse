import crypto from 'node:crypto';
import type { MerkleInclusionProof, MerkleProofStep } from '@/types/federatedProof';

const LEAF_PREFIX = Buffer.from([0x00]);
const NODE_PREFIX = Buffer.from([0x01]);

export function hashMerkleLeaf(canonicalData: string): string {
    return crypto
        .createHash('sha256')
        .update(Buffer.concat([LEAF_PREFIX, Buffer.from(canonicalData, 'utf8')]))
        .digest('hex');
}

export function hashMerkleNode(leftHex: string, rightHex: string): string {
    return crypto
        .createHash('sha256')
        .update(
            Buffer.concat([
                NODE_PREFIX,
                Buffer.from(leftHex, 'hex'),
                Buffer.from(rightHex, 'hex'),
            ])
        )
        .digest('hex');
}

export interface BuiltMerkleTree {
    root: string;
    levels: string[][];
}

/**
 * Construct a deterministic binary Merkle tree over ordered leaf hashes.
 * Odd nodes at any level are paired with themselves (standard Bitcoin/RFC-6962 padding).
 */
export function buildMerkleTree(leafHashes: string[]): BuiltMerkleTree {
    if (leafHashes.length === 0) {
        const emptyRoot = crypto.createHash('sha256').update('EMPTY_MERKLE_TREE').digest('hex');
        return { root: emptyRoot, levels: [] };
    }

    const levels: string[][] = [[...leafHashes]];
    let currentLevel = [...leafHashes];

    while (currentLevel.length > 1) {
        const nextLevel: string[] = [];
        for (let i = 0; i < currentLevel.length; i += 2) {
            const left = currentLevel[i];
            const right = i + 1 < currentLevel.length ? currentLevel[i + 1] : left;
            nextLevel.push(hashMerkleNode(left, right));
        }
        levels.push(nextLevel);
        currentLevel = nextLevel;
    }

    return {
        root: currentLevel[0],
        levels,
    };
}

/**
 * Generate a compact O(log N) Merkle audit path proving `leafHashes[leafIndex]`
 * is committed inside `merkleRoot`.
 */
export function generateMerkleInclusionProof(
    leafHashes: string[],
    leafIndex: number
): MerkleInclusionProof {
    if (leafIndex < 0 || leafIndex >= leafHashes.length) {
        throw new Error(`Leaf index ${leafIndex} out of bounds for tree size ${leafHashes.length}`);
    }

    const tree = buildMerkleTree(leafHashes);
    const auditPath: MerkleProofStep[] = [];
    let idx = leafIndex;

    for (let levelIdx = 0; levelIdx < tree.levels.length - 1; levelIdx++) {
        const level = tree.levels[levelIdx];
        const isRightNode = idx % 2 === 1;
        const siblingIdx = isRightNode ? idx - 1 : idx + 1 < level.length ? idx + 1 : idx;

        auditPath.push({
            position: isRightNode ? 'left' : 'right',
            hash: level[siblingIdx],
        });

        idx = Math.floor(idx / 2);
    }

    return {
        leafHash: leafHashes[leafIndex],
        leafIndex,
        merkleRoot: tree.root,
        auditPath,
    };
}

/**
 * Independently verify a Merkle inclusion proof against an anchored state root.
 */
export function verifyMerkleInclusionProof(proof: MerkleInclusionProof): boolean {
    let computed = proof.leafHash;

    for (const step of proof.auditPath) {
        computed =
            step.position === 'left'
                ? hashMerkleNode(step.hash, computed)
                : hashMerkleNode(computed, step.hash);
    }

    return computed === proof.merkleRoot;
}