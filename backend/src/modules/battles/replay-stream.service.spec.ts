import { Test, TestingModule } from '@nestjs/testing';
import { ReplayStreamService } from './replay-stream.service';
import { ScyllaKeystrokeService } from '../analytics/scylla-keystroke.service';
import { BattlesGateway } from './battles.gateway';
import { AntiBotService } from './anti-bot.service';

describe('ReplayStreamService', () => {
  let service: ReplayStreamService;
  let scyllaService: ScyllaKeystrokeService;

  beforeEach(async () => {
    scyllaService = new ScyllaKeystrokeService({
      keyspace: 'codepulse_replay_test',
      table: 'keystrokes_replay_test',
      batchFlushIntervalMs: 20,
    });
    await scyllaService.onModuleInit();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReplayStreamService,
        {
          provide: ScyllaKeystrokeService,
          useValue: scyllaService,
        },
      ],
    }).compile();

    service = module.get<ReplayStreamService>(ReplayStreamService);
  });

  afterEach(async () => {
    await scyllaService.onModuleDestroy();
  });

  it('retrieves sequential match replay timeline with relative offsets for scrubbing', async () => {
    const battleId = 'replay-battle-xyz';
    const baseDate = new Date('2026-11-18T10:00:00Z');

    // Ingest events
    await service.ingestKeystrokesBulk([
      {
        battleId,
        timestamp: baseDate,
        playerId: 'p1',
        delta: 'def solve():',
      },
      {
        battleId,
        timestamp: new Date(baseDate.getTime() + 1500),
        playerId: 'p1',
        delta: '    pass',
      },
      {
        battleId,
        timestamp: new Date(baseDate.getTime() + 3000),
        playerId: 'p2',
        delta: 'const x = 1;',
      },
    ]);

    await scyllaService.flushBatch();

    const timeline = await service.getMatchReplayTimeline(battleId);

    expect(timeline.battleId).toBe(battleId);
    expect(timeline.totalEvents).toBe(3);
    expect(timeline.durationMs).toBe(3000);
    expect(timeline.frames.length).toBe(3);
    expect(timeline.frames[0].relativeOffsetMs).toBe(0);
    expect(timeline.frames[1].relativeOffsetMs).toBe(1500);
    expect(timeline.frames[2].relativeOffsetMs).toBe(3000);
    expect(timeline.frames[2].playerId).toBe('p2');
  });

  it('handles empty replay queries gracefully', async () => {
    const timeline = await service.getMatchReplayTimeline('empty-battle');
    expect(timeline.totalEvents).toBe(0);
    expect(timeline.frames).toEqual([]);
  });

  describe('Remotion Video Highlight Generator (#1091)', () => {
    it('renders a 30-second 1080p MP4 highlight reel in under 15 seconds', async () => {
      const battleId = 'clutch-battle-101';
      const result = await service.renderDecisiveHighlightClip(battleId, {
        durationSeconds: 30,
        format: 'HORIZONTAL',
      });

      expect(result.battleId).toBe(battleId);
      expect(result.durationSeconds).toBe(30);
      expect(result.resolution).toBe('1920x1080');
      expect(result.renderTimeMs).toBeLessThan(15000); // Renders in under 15 seconds SLA
      expect(result.codec).toBe('h264');
      expect(result.videoUrl).toContain('.mp4');
      expect(result.socialPlatformsReady).toContain('twitter');
      expect(result.socialPlatformsReady).toContain('linkedin');
    });

    it('supports VERTICAL (1080x1920) format for TikTok / Reels / Shorts', async () => {
      const battleId = 'reels-battle-202';
      const result = await service.renderDecisiveHighlightClip(battleId, {
        durationSeconds: 30,
        format: 'VERTICAL',
      });

      expect(result.resolution).toBe('1080x1920');
      expect(result.renderTimeMs).toBeLessThan(15000);
      expect(result.socialPlatformsReady).toContain('tiktok');
      expect(result.socialPlatformsReady).toContain('youtube_shorts');
    });
  });

  describe('Delta Replay Scrubbing & Brotli Compression (#405)', () => {
    it('buffers deltas into 5-second chunks, compresses via Brotli under 100KB budget, and reconstructs on seek/play/2x/4x', () => {
      const battleId = 'delta-scrub-405';
      const gateway = new BattlesGateway(new AntiBotService(), undefined, service);
      const t0 = 1_700_000_000_000;

      // Queuing within 5s does not flush yet
      expect(
        gateway.recordReplayDelta(
          {
            battleId,
            timestampOffsetMs: 100,
            playerId: 'p1',
            diff: { op: 'insert', start: 0, text: 'function ' },
            cursorPosition: { line: 1, column: 9 },
          },
          t0,
        ),
      ).toBeNull();

      expect(
        gateway.recordReplayDelta(
          {
            battleId,
            timestampOffsetMs: 2500,
            playerId: 'p1',
            diff: { op: 'insert', start: 9, text: 'win() {}' },
            cursorPosition: { line: 1, column: 17 },
          },
          t0 + 2500,
        ),
      ).toBeNull();

      // At >= 5000ms threshold, chunk flushes automatically with Brotli compression
      const flushed = gateway.recordReplayDelta(
        {
          battleId,
          timestampOffsetMs: 5100,
          playerId: 'p1',
          diff: { op: 'replace', start: 15, end: 17, text: '{ return 42; }' },
          cursorPosition: { line: 1, column: 29 },
        },
        t0 + 5000,
      );

      expect(flushed).not.toBeNull();
      expect(flushed!.compressionCodec).toBe('brotli');
      expect(flushed!.frameCount).toBe(3);

      const roundtrip = service.decompressDeltaFramesBrotli(flushed!.payload);
      expect(roundtrip).toHaveLength(3);

      // Verify WebSocket playback scrubbing (play, seek to 2500ms, seek to 5100ms, 2x/4x speed, pause)
      const playing = gateway.handleReplayPlaybackControl(battleId, 'PLAY');
      expect(playing?.status).toBe('PLAYING');

      const speed2x = gateway.handleReplayPlaybackControl(battleId, 'SET_SPEED', 2);
      expect(speed2x?.speed).toBe(2);

      const speed4x = gateway.handleReplayPlaybackControl(battleId, 'SET_SPEED', 4);
      expect(speed4x?.speed).toBe(4);

      const midSeek = gateway.handleReplayPlaybackControl(battleId, 'SEEK', 2500);
      expect(midSeek?.currentOffsetMs).toBe(2500);
      expect(midSeek?.reconstructedTextByPlayer['p1']).toBe('function win() {}');

      const endSeek = gateway.handleReplayPlaybackControl(battleId, 'SEEK', 5100);
      expect(endSeek?.reconstructedTextByPlayer['p1']).toBe('function win() { return 42; }');

      const paused = gateway.handleReplayPlaybackControl(battleId, 'PAUSE');
      expect(paused?.status).toBe('PAUSED');

      // Assert Brotli storage footprint efficiency well below 100KB for dense delta chunks
      const bulkFrames = Array.from({ length: 1500 }, (_, idx) => ({
        battleId,
        timestampOffsetMs: idx * 600,
        playerId: idx % 2 === 0 ? 'p1' : 'p2',
        diff: { op: 'insert' as const, start: 0, text: 'a' },
        cursorPosition: { line: 1, column: idx % 80 },
      }));
      const compressedBulk = service.compressDeltaFramesBrotli(bulkFrames);
      expect(compressedBulk.byteLength).toBeLessThan(100 * 1024);
    });
  });
});

