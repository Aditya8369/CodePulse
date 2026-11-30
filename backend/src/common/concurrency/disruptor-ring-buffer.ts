export type WaitStrategyMode = 'BusySpin' | 'Yielding' | 'Sleeping';

export interface RingBufferSlotMetadata {
  sequence: number;
  roomCode: number;
  eventCode: number;
  payloadValue: number;
  timestampUs: number;
}

export interface BatchPersistenceStats {
  totalEventsIngested: number;
  totalBatchesFlushed: number;
  directPerEventWritesAvoided: number;
  estimatedIopsReductionPercent: number;
}

/**
 * Header layout (Int32Array over SharedArrayBuffer, 64 bytes = 16 Int32 words):
 * [0] producerSequence (claimed sequence, -1 initially)
 * [1] publishedSequence (last published sequence, -1 initially)
 * [2] consumerSequence (last consumed sequence, -1 initially)
 * [3] shutdownFlag (0 = active, 1 = stopping)
 */
const HEADER_INTS = 16;
const SLOT_INTS = 8; // [readyFlag, eventCode, payloadValue, roomCode, tsHigh, tsLow, reserved1, reserved2]

function nextPowerOfTwo(value: number): number {
  let n = Math.max(2, Math.floor(value));
  n -= 1;
  n |= n >> 1;
  n |= n >> 2;
  n |= n >> 4;
  n |= n >> 8;
  n |= n >> 16;
  return n + 1;
}

export class DisruptorRingBuffer {
  readonly capacity: number;
  private readonly mask: number;
  private readonly sharedBuffer: SharedArrayBuffer;
  private readonly header: Int32Array;
  private readonly slots: Int32Array;
  private readonly waitStrategy: WaitStrategyMode;
  private readonly sleepMs: number;

  constructor(
    requestedCapacity = 65536,
    waitStrategy: WaitStrategyMode = 'Yielding',
    sleepMs = 1,
  ) {
    this.capacity = nextPowerOfTwo(requestedCapacity);
    this.mask = this.capacity - 1;
    this.waitStrategy = waitStrategy;
    this.sleepMs = Math.max(1, sleepMs);

    const totalInts = HEADER_INTS + this.capacity * SLOT_INTS;
    this.sharedBuffer = new SharedArrayBuffer(totalInts * Int32Array.BYTES_PER_ELEMENT);
    this.header = new Int32Array(this.sharedBuffer, 0, HEADER_INTS);
    this.slots = new Int32Array(
      this.sharedBuffer,
      HEADER_INTS * Int32Array.BYTES_PER_ELEMENT,
      this.capacity * SLOT_INTS,
    );

    Atomics.store(this.header, 0, -1);
    Atomics.store(this.header, 1, -1);
    Atomics.store(this.header, 2, -1);
    Atomics.store(this.header, 3, 0);
  }

  getRawSharedBuffer(): SharedArrayBuffer {
    return this.sharedBuffer;
  }

  getPublishedSequence(): number {
    return Atomics.load(this.header, 1);
  }

  getConsumerSequence(): number {
    return Atomics.load(this.header, 2);
  }

  /**
   * Hot-path lock-free claim + write using Atomics.compareExchange.
   * Uses primitive integers only so zero heap objects are allocated per event.
   */
  tryPublishPrimitive(
    roomCode: number,
    eventCode: number,
    payloadValue: number,
    timestampUs: number,
  ): number {
    let spins = 0;

    while (true) {
      const currentClaimed = Atomics.load(this.header, 0);
      const nextSeq = currentClaimed + 1;
      const consumerSeq = Atomics.load(this.header, 2);

      // Ring full guard: prevent overwriting unconsumed slots
      if (nextSeq - consumerSeq > this.capacity) {
        if (this.waitStrategy === 'BusySpin') {
          spins++;
          if (spins > 1024) return -1;
          continue;
        }
        return -1;
      }

      const exchanged = Atomics.compareExchange(this.header, 0, currentClaimed, nextSeq);
      if (exchanged === currentClaimed) {
        const base = (nextSeq & this.mask) * SLOT_INTS;
        const tsHigh = Math.floor(timestampUs / 0x100000000) | 0;
        const tsLow = timestampUs | 0;

        this.slots[base + 1] = eventCode | 0;
        this.slots[base + 2] = payloadValue | 0;
        this.slots[base + 3] = roomCode | 0;
        this.slots[base + 4] = tsHigh;
        this.slots[base + 5] = tsLow;
        Atomics.store(this.slots, base, 1);
        Atomics.store(this.header, 1, nextSeq);
        Atomics.notify(this.header, 1, 1);
        return nextSeq;
      }

      this.applyWaitStep(spins++);
    }
  }

  private applyWaitStep(spinCount: number): void {
    if (this.waitStrategy === 'BusySpin') {
      return;
    }
    if (this.waitStrategy === 'Yielding') {
      if (spinCount % 64 === 0) {
        Atomics.wait(this.header, 1, Atomics.load(this.header, 1), 0);
      }
      return;
    }
    // Sleeping strategy
    Atomics.wait(this.header, 1, Atomics.load(this.header, 1), this.sleepMs);
  }

  /**
   * Drains up to `maxBatchSize` available events from the ring buffer.
   */
  drainBatch(maxBatchSize = 512): RingBufferSlotMetadata[] {
    const published = Atomics.load(this.header, 1);
    let consumed = Atomics.load(this.header, 2);
    if (consumed >= published) {
      return [];
    }

    const targetEnd = Math.min(published, consumed + Math.max(1, maxBatchSize));
    const batch: RingBufferSlotMetadata[] = [];

    for (let seq = consumed + 1; seq <= targetEnd; seq++) {
      const base = (seq & this.mask) * SLOT_INTS;
      if (Atomics.load(this.slots, base) !== 1) {
        break;
      }
      const eventCode = this.slots[base + 1];
      const payloadValue = this.slots[base + 2];
      const roomCode = this.slots[base + 3];
      const tsHigh = this.slots[base + 4];
      const tsLow = this.slots[base + 5] >>> 0;
      const timestampUs = tsHigh * 0x100000000 + tsLow;

      Atomics.store(this.slots, base, 0);
      consumed = seq;

      batch.push({
        sequence: seq,
        roomCode,
        eventCode,
        payloadValue,
        timestampUs,
      });
    }

    if (consumed > Atomics.load(this.header, 2)) {
      Atomics.store(this.header, 2, consumed);
    }

    return batch;
  }
}
