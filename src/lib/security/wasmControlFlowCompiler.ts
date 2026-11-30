import crypto from 'node:crypto';

/**
 * Encode unsigned integer as WebAssembly LEB128 variable-length bytes.
 */
function encodeULEB128(value: number): number[] {
    const bytes: number[] = [];
    let v = value >>> 0;
    do {
        let byte = v & 0x7f;
        v >>>= 7;
        if (v !== 0) byte |= 0x80;
        bytes.push(byte);
    } while (v !== 0);
    return bytes;
}

/**
 * Encode signed 32-bit integer as WebAssembly SLEB128 bytes.
 */
function encodeSLEB128(value: number): number[] {
    const bytes: number[] = [];
    let v = value | 0;
    let more = true;
    while (more) {
        const byte = v & 0x7f;
        v >>= 7;
        if ((v === 0 && (byte & 0x40) === 0) || (v === -1 && (byte & 0x40) !== 0)) {
            more = false;
        } else {
            bytes.push(byte | 0x80);
        }
        if (!more) bytes.push(byte);
    }
    return bytes;
}

function createWasmSection(sectionId: number, payload: number[]): number[] {
    return [sectionId, ...encodeULEB128(payload.length), ...payload];
}

function encodeWasmString(str: string): number[] {
    const utf8 = Array.from(Buffer.from(str, 'utf8'));
    return [...encodeULEB128(utf8.length), ...utf8];
}

export interface FlattenedWasmArtifact {
    wasmBytes: Uint8Array;
    stateIds: {
        entryState: number;
        unmaskState: number;
        transformState: number;
        commitState: number;
        exitState: number;
    };
}

/**
 * Compile a homomorphic ring evaluation kernel into a valid WebAssembly binary
 * whose linear execution blocks are flattened into a randomized state-machine
 * loop (`loop` + `state` dispatcher) and steganographically watermarked via a
 * custom `cp_wm` WASM section.
 *
 * Kernel signature exported as `eval_homomorphic(maskedInput: i32, mask: i32, blind: i32, mult: i32, salt: i32) -> i32`:
 *   1. Unmasks input in Z_{2^32}: `x = (maskedInput - blind) ^ mask`
 *   2. Applies challenge linear/quadratic kernel: `y = (x * x) + (3 * x) + 7`
 *   3. Produces homomorphic output commitment: `C(y) = (y * mult + salt) mod 2^32`
 */
export function compileFlattenedHomomorphicWasm(
    watermarkSignature: string
): FlattenedWasmArtifact {
    // Generate 5 unique randomized 24-bit opaque state dispatcher IDs
    const used = new Set<number>();
    const nextStateId = (): number => {
        let candidate = 0;
        while (candidate === 0 || used.has(candidate)) {
            candidate = (crypto.randomBytes(3).readUIntBE(0, 3) & 0x0fffff) + 0x1000;
        }
        used.add(candidate);
        return candidate;
    };

    const entryState = nextStateId();
    const unmaskState = nextStateId();
    const transformState = nextStateId();
    const commitState = nextStateId();
    const exitState = nextStateId();

    // Randomize physical block ordering inside the flattened state dispatcher
    // so static decompilers cannot infer execution order from bytecode offset.
    const blocks: Array<{ stateId: number; emitBody: () => number[] }> = [
        {
            stateId: unmaskState,
            emitBody: () => [
                // local 5 (x) = (local 0 (maskedInput) - local 2 (blind)) ^ local 1 (mask)
                0x20, 0x00, // local.get 0
                0x20, 0x02, // local.get 2
                0x6b,       // i32.sub
                0x20, 0x01, // local.get 1
                0x73,       // i32.xor
                0x21, 0x05, // local.set 5
                // transition state -> transformState
                0x41, ...encodeSLEB128(transformState),
                0x21, 0x07, // local.set 7 (state)
            ],
        },
        {
            stateId: transformState,
            emitBody: () => [
                // local 6 (y) = (x * x) + (3 * x) + 7
                0x20, 0x05, // local.get 5
                0x20, 0x05, // local.get 5
                0x6c,       // i32.mul
                0x20, 0x05, // local.get 5
                0x41, ...encodeSLEB128(3),
                0x6c,       // i32.mul
                0x6a,       // i32.add
                0x41, ...encodeSLEB128(7),
                0x6a,       // i32.add
                0x21, 0x06, // local.set 6
                // transition state -> commitState
                0x41, ...encodeSLEB128(commitState),
                0x21, 0x07, // local.set 7 (state)
            ],
        },
        {
            stateId: commitState,
            emitBody: () => [
                // local 6 = (local 6 * local 3 (mult)) + local 4 (salt)
                0x20, 0x06, // local.get 6
                0x20, 0x03, // local.get 3
                0x6c,       // i32.mul
                0x20, 0x04, // local.get 4
                0x6a,       // i32.add
                0x21, 0x06, // local.set 6
                // transition state -> exitState
                0x41, ...encodeSLEB128(exitState),
                0x21, 0x07, // local.set 7 (state)
            ],
        },
        {
            stateId: entryState,
            emitBody: () => [
                // Opaque entry initialization -> transition to unmaskState
                0x41, ...encodeSLEB128(unmaskState),
                0x21, 0x07, // local.set 7 (state)
            ],
        },
    ];

    // Cryptographic Fisher-Yates shuffle of basic blocks
    for (let i = blocks.length - 1; i > 0; i--) {
        const j = crypto.randomInt(0, i + 1);
        [blocks[i], blocks[j]] = [blocks[j], blocks[i]];
    }

    // Build WASM function bytecode
    // Locals: 3 additional i32 locals -> local 5 (x), local 6 (y), local 7 (state)
    const bodyInstructions: number[] = [
        0x01, // 1 local declaration group
        0x03, 0x7f, // 3 locals of type i32
        // state = entryState
        0x41, ...encodeSLEB128(entryState),
        0x21, 0x07,
        // loop $dispatch (blocktype void = 0x40)
        0x03, 0x40,
    ];

    for (const blk of blocks) {
        bodyInstructions.push(
            0x20, 0x07, // local.get 7 (state)
            0x41, ...encodeSLEB128(blk.stateId),
            0x46,       // i32.eq
            0x04, 0x40, // if (void)
            ...blk.emitBody(),
            0x0b        // end if
        );
    }

    // Continue loop while state != exitState
    bodyInstructions.push(
        0x20, 0x07, // local.get 7
        0x41, ...encodeSLEB128(exitState),
        0x47,       // i32.ne
        0x0d, 0x00, // br_if 0 (loop $dispatch)
        0x0b,       // end loop
        0x20, 0x06, // local.get 6 (homomorphic commitment result)
        0x0b        // end function
    );

    // 1. Type Section (id = 1): 1 func type (5 x i32) -> (i32)
    const typeSection = createWasmSection(1, [
        0x01, // 1 type
        0x60, // func
        0x05, 0x7f, 0x7f, 0x7f, 0x7f, 0x7f, // 5 i32 params
        0x01, 0x7f, // 1 i32 result
    ]);

    // 2. Function Section (id = 3): 1 function using type index 0
    const functionSection = createWasmSection(3, [0x01, 0x00]);

    // 3. Export Section (id = 7): export "eval_homomorphic" -> func 0
    const exportSection = createWasmSection(7, [
        0x01,
        ...encodeWasmString('eval_homomorphic'),
        0x00, // export kind: function
        0x00, // function index 0
    ]);

    // 4. Code Section (id = 10): function 0 body
    const codeEntry = [...encodeULEB128(bodyInstructions.length), ...bodyInstructions];
    const codeSection = createWasmSection(10, [0x01, ...codeEntry]);

    // 5. Steganographic Watermark Custom Section (id = 0, name = "cp_wm")
    const wmPayload = [
        ...encodeWasmString('cp_wm'),
        ...Array.from(Buffer.from(watermarkSignature, 'utf8')),
    ];
    const customWatermarkSection = createWasmSection(0, wmPayload);

    const wasmHeader = [0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00];
    const fullBinary = new Uint8Array([
        ...wasmHeader,
        ...typeSection,
        ...functionSection,
        ...exportSection,
        ...codeSection,
        ...customWatermarkSection,
    ]);

    return {
        wasmBytes: fullBinary,
        stateIds: {
            entryState,
            unmaskState,
            transformState,
            commitState,
            exitState,
        },
    };
}