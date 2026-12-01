import {
  DisruptorRingBuffer,
  type RingBufferSlotMetadata,
  type WaitStrategyMode,
} from '../../common/concurrency/disruptor-ring-buffer';

export interface IncomingBattleSocketFrame {
  roomId: string;
  eventType: string;
  keyCode: number;
  timestampUs?: number;
}

export interface WorkerDispatchSink {
  dispatchBatch: (roomId: string, slots: RingBufferSlotMetadata[]) => Promise<void> | void;
}

export class BattlesGateway {
  private readonly ringBuffer: DisruptorRingBuffer;
  private readonly roomToId = new Map<string, number>();
  private readonly idToRoom = new Map<number, string>();
  private nextRoomId = 1;

  constructor(
    capacity = 65536,
    waitStrategy: WaitStrategyMode = 'Yielding',
    private readonly workerSink?: WorkerDispatchSink,
  ) {
    this.ringBuffer = new DisruptorRingBuffer(capacity, waitStrategy);
  }

  private getOrCreateRoomCode(roomId: string): number {
    const existing = this.roomToId.get(roomId);
    if (existing !== undefined) return existing;
    const assigned = this.nextRoomId++;
    this.roomToId.set(roomId, assigned);
    this.idToRoom.set(assigned, roomId);
    return assigned;
  }

  private encodeEventType(eventType: string): number {
    if (eventType === 'key_down') return 1;
    if (eventType === 'key_up') return 2;
    if (eventType === 'submission') return 3;
    return 9;
  }

  getRingBuffer(): DisruptorRingBuffer {
    return this.ringBuffer;
  }

  /**
   * Buffers incoming WebSocket battle frames directly into the lock-free ring buffer.
   */
  ingestFrame(frame: IncomingBattleSocketFrame): number {
    const roomCode = this.getOrCreateRoomCode(frame.roomId);
    const eventCode = this.encodeEventType(frame.eventType);
    const ts = frame.timestampUs ?? Date.now() * 1000;
    return this.ringBuffer.tryPublishPrimitive(roomCode, eventCode, frame.keyCode, ts);
  }

  /**
   * Drains buffered frames from the ring buffer and dispatches grouped batches to worker threads.
   */
  async flushToWorkerPool(batchSize = 512): Promise<number> {
    const slots = this.ringBuffer.drainBatch(batchSize);
    if (slots.length === 0) return 0;

    const grouped = new Map<string, RingBufferSlotMetadata[]>();
    for (const slot of slots) {
      const roomName = this.idToRoom.get(slot.roomCode) ?? `room-${slot.roomCode}`;
      const list = grouped.get(roomName);
      if (list) {
        list.push(slot);
      } else {
        grouped.set(roomName, [slot]);
      }
    }

    if (this.workerSink) {
      for (const [roomName, roomSlots] of grouped.entries()) {
        await this.workerSink.dispatchBatch(roomName, roomSlots);
      }
    }

    return slots.length;
  }
}
