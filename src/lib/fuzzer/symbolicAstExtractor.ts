import crypto from 'node:crypto';
import type { FuzzVector, SymbolicConstraint } from '@/types/differentialFuzzing';

/**
 * Extract symbolic path constraints (comparison thresholds, magic constants,
 * string checks, length guards) from competitor source AST/tokens.
 */
export function extractSymbolicConstraints(
    code: string,
    sourceCompetitor: 'A' | 'B'
): SymbolicConstraint[] {
    const constraints: SymbolicConstraint[] = [];
    const sanitized = code
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');

    // 1. Numeric boundary comparisons (e.g., x === 42, n >= 1000, depth > 500)
    const numCompRegex =
        /(?:===?|!==?|<=?|>=?)\s*(-?\d+(?:\.\d+)?)|(-?\d+(?:\.\d+)?)\s*(?:===?|!==?|<=?|>=?)/g;
    let numMatch: RegExpExecArray | null;
    while ((numMatch = numCompRegex.exec(sanitized)) !== null) {
        const rawNum = Number(numMatch[1] ?? numMatch[2]);
        if (Number.isFinite(rawNum)) {
            constraints.push({ type: 'numeric_boundary', value: rawNum, sourceCompetitor });
            constraints.push({ type: 'numeric_boundary', value: rawNum - 1, sourceCompetitor });
            constraints.push({ type: 'numeric_boundary', value: rawNum + 1, sourceCompetitor });
        }
    }

    // 2. `.length` threshold constraints (e.g., arr.length > 64)
    const lenRegex = /\.length\s*(?:===?|!==?|<=?|>=?)\s*(\d+)/g;
    let lenMatch: RegExpExecArray | null;
    while ((lenMatch = lenRegex.exec(sanitized)) !== null) {
        const threshold = Number(lenMatch[1]);
        constraints.push({ type: 'length_threshold', value: threshold, sourceCompetitor });
        constraints.push({ type: 'length_threshold', value: threshold + 1, sourceCompetitor });
    }

    // 3. String literal equality branches
    const strRegex = /===?\s*['"]([^'"\\]{1,32})['"]/g;
    let strMatch: RegExpExecArray | null;
    while ((strMatch = strRegex.exec(sanitized)) !== null) {
        constraints.push({ type: 'string_literal', value: strMatch[1], sourceCompetitor });
    }

    // 4. Nullish guards
    if (/!==?\s*(?:null|undefined)|\?\./.test(sanitized)) {
        constraints.push({ type: 'nullish_guard', value: null, sourceCompetitor });
    }

    return constraints;
}

/**
 * Build a deterministic PRNG (Mulberry32) so fuzz campaigns are reproducible
 * from a match seed while mutating inputs continuously.
 */
function createSeededRng(seedStr: string): () => number {
    let h = crypto.createHash('sha256').update(seedStr).digest().readUInt32LE(0);
    return () => {
        h |= 0;
        h = (h + 0x6d2b79f5) | 0;
        let t = Math.imul(h ^ (h >>> 15), 1 | h);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/**
 * Create a self-referential circular object graph to expose naive JSON.stringify
 * or unbounded DFS traversal bugs.
 */
function buildCircularGraph(depth: number): Record<string, unknown> {
    const root: Record<string, unknown> = { id: 'node_0', weight: 1, children: [] };
    let current = root;
    for (let i = 1; i <= depth; i++) {
        const next: Record<string, unknown> = {
            id: `node_${i}`,
            weight: i * 7,
            parent: current,
            children: [root], // Back-edge cycle to root
        };
        (current.children as unknown[]).push(next);
        current = next;
    }
    root.self = root;
    return root;
}

/**
 * Build a deeply nested linked-list/tree structure to stress call-stack recursion limits.
 */
function buildDeepRecursiveChain(depth: number): Record<string, unknown> {
    let node: Record<string, unknown> = { value: depth, next: null };
    for (let i = depth - 1; i >= 0; i--) {
        node = { value: i, next: node };
    }
    return node;
}

/**
 * Generate adversarial inputs combining extracted symbolic constraints with
 * mutated boundary stressors.
 */
export function synthesizeAdversarialVectors(
    constraints: SymbolicConstraint[],
    iterations = 24,
    seed = 'codepulse-live-match'
): FuzzVector[] {
    const rng = createSeededRng(seed);
    const vectors: FuzzVector[] = [];

    // A. Symbolic path-derived vectors
    const seenSymbolic = new Set<string>();
    for (const c of constraints) {
        const key = `${c.type}:${String(c.value)}`;
        if (seenSymbolic.has(key)) continue;
        seenSymbolic.add(key);

        if (c.type === 'numeric_boundary' && typeof c.value === 'number') {
            vectors.push({
                id: `sym-num-${vectors.length}`,
                category: 'symbolic_boundary',
                description: `Symbolic numeric boundary (${c.value}) from Competitor ${c.sourceCompetitor}`,
                args: [c.value, Array.from({ length: Math.min(32, Math.max(0, Math.abs(Math.trunc(c.value)))) }, (_, i) => i)],
                hasCircularRefs: false,
            });
        } else if (c.type === 'length_threshold' && typeof c.value === 'number') {
            const len = Math.min(2500, Math.max(0, c.value));
            vectors.push({
                id: `sym-len-${vectors.length}`,
                category: 'symbolic_boundary',
                description: `Symbolic array length threshold (len=${len})`,
                args: [Array.from({ length: len }, (_, i) => len - i)],
                hasCircularRefs: false,
            });
        } else if (c.type === 'string_literal' && typeof c.value === 'string') {
            vectors.push({
                id: `sym-str-${vectors.length}`,
                category: 'symbolic_boundary',
                description: `Symbolic branch literal ("${c.value}") & mutated prefix/suffix`,
                args: [c.value],
                hasCircularRefs: false,
            });
        }
    }

    // B. Worst-case sorting & O(N^2) algorithmic stress permutations
    const largeN = 2000;
    const reverseSorted = Array.from({ length: largeN }, (_, i) => largeN - i);
    const organPipe = [
        ...Array.from({ length: largeN / 2 }, (_, i) => i * 2),
        ...Array.from({ length: largeN / 2 }, (_, i) => largeN - i * 2),
    ];
    const allDuplicates = Array.from({ length: largeN }, () => 42);

    vectors.push(
        {
            id: 'adv-sort-reverse',
            category: 'worst_case_permutation',
            description: `Reverse-sorted adversarial array (N=${largeN}) targeting quicksort pivot degradation`,
            args: [reverseSorted],
            hasCircularRefs: false,
        },
        {
            id: 'adv-sort-organ-pipe',
            category: 'worst_case_permutation',
            description: `Organ-pipe bitonic permutation (N=${largeN})`,
            args: [organPipe],
            hasCircularRefs: false,
        },
        {
            id: 'adv-sort-duplicates',
            category: 'worst_case_permutation',
            description: `All-equal duplicate array (N=${largeN}) targeting 3-way partition edge cases`,
            args: [allDuplicates],
            hasCircularRefs: false,
        }
    );

    // C. Multibyte Unicode grapheme clusters, surrogate pairs, RTL overrides & zero-width joiners
    const unicodePayloads = [
        '👨‍👩‍👧‍👦🏳️‍🌈👩🏽‍💻', // ZWJ family & skin-tone grapheme clusters
        'நி בוֹא\u202Eevil_rtl\u202C\u0000', // Tamil/Hebrew combining marks + RTL override + NUL byte
        '𝕳𝖊𝖑𝖑𝖔_𝕊𝕦𝕣𝕣𝕠𝕘𝕒𝕥𝕖_𝄞', // Astral plane SMP code points
        'e\u0301\u0302\u0303\u0304\u0305'.repeat(64), // Zalgo combining diacritic stack
    ];
    unicodePayloads.forEach((payload, idx) => {
        vectors.push({
            id: `adv-unicode-${idx}`,
            category: 'multibyte_unicode',
            description: `Multibyte Unicode & astral surrogate stress sequence #${idx + 1}`,
            args: [payload],
            hasCircularRefs: false,
        });
    });

    // D. Maximum recursion depth chain
    vectors.push({
        id: 'adv-recursion-deep',
        category: 'max_recursion_depth',
        description: 'Deeply nested recursive chain (depth=4500) testing call-stack overflow resilience',
        args: [buildDeepRecursiveChain(4500)],
        hasCircularRefs: false,
    });

    // E. Circular reference graph
    vectors.push({
        id: 'adv-circular-graph',
        category: 'circular_reference_graph',
        description: 'Cyclic object graph with back-edges and root self-reference',
        args: [buildCircularGraph(12)],
        hasCircularRefs: true,
    });

    // F. Numeric IEEE-754 & BigInt edge cases
    const numericEdges = [0, -0, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER, Number.MIN_SAFE_INTEGER, 1e-12];
    for (const edgeVal of numericEdges) {
        vectors.push({
            id: `adv-num-${String(edgeVal)}`,
            category: 'numeric_edge_case',
            description: `IEEE-754 numeric boundary (${String(edgeVal)})`,
            args: [edgeVal],
            hasCircularRefs: false,
        });
    }

    // G. Continuous mutation-based fuzz vectors up to requested iteration budget
    while (vectors.length < iterations) {
        const len = Math.floor(rng() * 600) + 50;
        const mutatedArr = Array.from({ length: len }, () =>
            Math.floor((rng() - 0.5) * 1_000_000)
        );
        vectors.push({
            id: `mut-fuzz-${vectors.length}`,
            category: 'worst_case_permutation',
            description: `PRNG mutated array distribution (N=${len})`,
            args: [mutatedArr],
            hasCircularRefs: false,
        });
    }

    return vectors.slice(0, Math.max(iterations, 14));
}