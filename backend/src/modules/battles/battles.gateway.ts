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

export interface KeystrokePacketMessage {
  battleId: string;
  playerId: string;
  events: BiometricKeystrokeEvent[];
}

export class BattlesGateway {
  private readonly pendingAnalyses = new Map<string, Promise<CadenceEvaluationResult>>();

  constructor(
    private readonly antiBotService: AntiBotService = new AntiBotService(),
    private readonly onModeratorAlert?: (result: CadenceEvaluationResult) => void,
    private readonly replayStreamService?: ReplayStreamService,
  ) {}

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
