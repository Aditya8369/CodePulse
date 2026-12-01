import {
  DisruptorRingBuffer,
  type RingBufferSlotMetadata,
  type WaitStrategyMode,
} from '../../common/concurrency/disruptor-ring-buffer';
import {
  AntiBotService,
  type BiometricKeystrokeEvent,
  type CadenceEvaluationResult,
} from './anti-bot.service';
import {
  ReplayStreamService,
  type BufferedDeltaChunk,
  type KeystrokeDeltaFrame,
  type PlaybackCommand,
  type ReplayPlaybackState,
} from './replay-stream.service';

export interface IncomingBattleSocketFrame {
  roomId: string;
  eventType: string;
  keyCode: number;
  timestampUs?: number;
}

export interface WorkerDispatchSink {
  dispatchBatch: (roomId: string, slots: RingBufferSlotMetadata[]) => Promise<void> | void;
}

export interface KeystrokePacketMessage {
  battleId: string;
  playerId: string;
  events: BiometricKeystrokeEvent[];
}

export class BattlesGateway {
  private readonly ringBuffer: DisruptorRingBuffer;
  private readonly roomToId = new Map<string, number>();
  private readonly idToRoom = new Map<number, string>();
  private readonly pendingAnalyses = new Map<string, Promise<CadenceEvaluationResult>>();
  private readonly workerSink?: WorkerDispatchSink;
  private readonly antiBotService: AntiBotService;
  private readonly onModeratorAlert?: (result: CadenceEvaluationResult) => void;
  private readonly replayStreamService?: ReplayStreamService;
  private nextRoomId = 1;

  constructor(
    capacityOrAntiBot: number | AntiBotService = 65536,
    waitStrategyOrAlert?: WaitStrategyMode | ((result: CadenceEvaluationResult) => void),
    workerSinkOrReplay?: WorkerDispatchSink | ReplayStreamService,
  ) {
    if (typeof capacityOrAntiBot === 'number') {
      const waitStrategy: WaitStrategyMode =
        typeof waitStrategyOrAlert === 'string' ? waitStrategyOrAlert : 'Yielding';
      this.ringBuffer = new DisruptorRingBuffer(capacityOrAntiBot, waitStrategy);
      this.workerSink =
        workerSinkOrReplay && 'dispatchBatch' in workerSinkOrReplay
          ? workerSinkOrReplay
          : undefined;
      this.antiBotService = new AntiBotService();
      this.onModeratorAlert = undefined;
      this.replayStreamService = undefined;
    } else {
      this.ringBuffer = new DisruptorRingBuffer(65536, 'Yielding');
      this.workerSink = undefined;
      this.antiBotService = capacityOrAntiBot ?? new AntiBotService();
      this.onModeratorAlert =
        typeof waitStrategyOrAlert === 'function' ? waitStrategyOrAlert : undefined;
      this.replayStreamService =
        workerSinkOrReplay && 'bufferKeystrokeDelta' in workerSinkOrReplay
          ? workerSinkOrReplay
          : undefined;
    }
  }

  onKeystrokeBatch(packet: KeystrokePacketMessage): {
    accepted: boolean;
    queuedAtUs: number;
  } {
    const queuedAtUs = Date.now() * 1000;
    const taskKey = `${packet.battleId}:${packet.playerId}:${queuedAtUs}`;

    const job = this.antiBotService
      .analyzeCadenceAsync({
        battleId: packet.battleId,
        playerId: packet.playerId,
        events: packet.events,
      })
      .then((result) => {
        if (result.flagged && result.moderatorNotified) {
          this.onModeratorAlert?.(result);
        }
        return result;
      })
      .finally(() => {
        this.pendingAnalyses.delete(taskKey);
      });

    this.pendingAnalyses.set(taskKey, job);

    return {
      accepted: true,
      queuedAtUs,
    };
  }

  async flushPendingAnalyses(): Promise<CadenceEvaluationResult[]> {
    const tasks = Array.from(this.pendingAnalyses.values());
    return Promise.all(tasks);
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

  /**
   * Records a keystroke delta frame into the 5-second buffered replay stream.
   */
  recordReplayDelta(frame: KeystrokeDeltaFrame, nowMs = Date.now()): BufferedDeltaChunk | null {
    if (!this.replayStreamService) {
      return null;
    }
    return this.replayStreamService.bufferKeystrokeDelta(frame, nowMs);
  }

  /**
   * Handles WebSocket spectator replay playback scrubbing commands (play/pause/seek/2x/4x).
   */
  handleReplayPlaybackControl(
    battleId: string,
    command: PlaybackCommand,
    value?: number,
    sessionId = `replay-${battleId}`,
  ): ReplayPlaybackState | null {
    if (!this.replayStreamService) {
      return null;
    }
    try {
      return this.replayStreamService.controlPlayback(sessionId, command, value);
    } catch {
      this.replayStreamService.createPlaybackSession(battleId, sessionId);
      return this.replayStreamService.controlPlayback(sessionId, command, value);
    }
  }
}
