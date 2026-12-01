import { BadRequestException } from '@nestjs/common';
import { RedisSerializerService } from './redis-serializer.service';
import { RedisService } from './redis.service';

describe('RedisSerializerService (Issue #387)', () => {
  let serializer: RedisSerializerService;

  beforeEach(() => {
    serializer = new RedisSerializerService();
  });

  it('roundtrips nested CodePulse battle room, socket, and user session models accurately', () => {
    const sampleSession = {
      sessionId: 'sess-9981',
      userId: 'user-777',
      username: 'code-with-dipak-777',
      rating: 2145.75,
      streak: 42,
      negativeAdjustment: -18,
      isPremium: true,
      roles: ['competitor', 'mentor'],
      nullField: null,
      roomState: {
        battleId: 'battle-123',
        phase: 'ROUND_ACTIVE',
        timeRemainingSec: 185,
        players: [
          { id: 'p1', score: 98.5, connected: true },
          { id: 'p2', score: 87.25, connected: true },
        ],
      },
      binaryChecksum: Buffer.from([0xde, 0xad, 0xbe, 0xef]),
    };

    const encoded = serializer.encodeWithMetrics(sampleSession);
    expect(Buffer.isBuffer(encoded.buffer)).toBe(true);
    expect(encoded.msgpackBytes).toBeLessThan(encoded.jsonBytes);

    const decoded = serializer.decode<typeof sampleSession>(encoded.buffer)!;
    expect(decoded.sessionId).toBe(sampleSession.sessionId);
    expect(decoded.rating).toBeCloseTo(2145.75, 5);
    expect(decoded.negativeAdjustment).toBe(-18);
    expect(decoded.isPremium).toBe(true);
    expect(decoded.nullField).toBeNull();
    expect(decoded.roomState.players).toHaveLength(2);
    expect(Buffer.isBuffer(decoded.binaryChecksum)).toBe(true);
    expect(decoded.binaryChecksum.equals(sampleSession.binaryChecksum)).toBe(true);
  });

  it('gracefully decodes legacy JSON strings and UTF-8 JSON Buffers during rolling migrations', () => {
    const legacySession = {
      userId: 'legacy-u1',
      socketId: 'sock-441',
      activeBattleId: 'b-old',
      ttlSeconds: 3600,
    };
    const jsonString = JSON.stringify(legacySession);
    const jsonBuffer = Buffer.from(jsonString, 'utf8');

    expect(serializer.decode(jsonString)).toEqual(legacySession);
    expect(serializer.decode(jsonBuffer)).toEqual(legacySession);
    expect(serializer.decode(null)).toBeNull();
    expect(serializer.decode(Buffer.alloc(0))).toBeNull();

    const metrics = serializer.getMetricsSnapshot();
    expect(metrics.legacyJsonFallbackCount).toBe(2);

    expect(() => serializer.decode(Buffer.from([0xc4, 0x10, 0x01]))).toThrow(
      BadRequestException,
    );
  });

  it('achieves >35% byte footprint reduction on 10,000 battle state objects and exposes Prometheus metrics', () => {
    const battleStates = Array.from({ length: 10_000 }, (_, idx) => ({
      roomId: `room-${idx}`,
      battleId: `battle-${idx}`,
      round: (idx % 3) + 1,
      status: 'ROUND_ACTIVE',
      roundTimeRemaining: 120 - (idx % 60),
      challenger: {
        userId: `user-a-${idx}`,
        socketId: `sock-challenger-${idx}`,
        username: `coder_alpha_${idx}`,
        score: 80 + (idx % 20),
        latencyMs: 18 + (idx % 12),
        isReady: true,
        connected: true,
      },
      opponent: {
        userId: `user-b-${idx}`,
        socketId: `sock-opponent-${idx}`,
        username: `coder_beta_${idx}`,
        score: 75 + (idx % 25),
        latencyMs: 22 + (idx % 15),
        isReady: true,
        connected: true,
      },
      spectatorSockets: [`spec-${idx}-1`, `spec-${idx}-2`, `spec-${idx}-3`],
      activeHeartbeat: true,
    }));

    const benchmark = serializer.benchmarkComparison(battleStates);
    expect(benchmark.objectCount).toBe(10_000);
    expect(benchmark.memoryReductionPercent).toBeGreaterThan(35);
    expect(benchmark.msgpackTotalBytes).toBeLessThan(benchmark.jsonTotalBytes);

    const prom = serializer.getPrometheusMetrics();
    expect(prom).toContain('codepulse_redis_serializer_operations_total');
    expect(prom).toContain('codepulse_redis_serializer_avg_latency_ms');
    expect(prom).toContain('codepulse_redis_serializer_msgpack_bytes_total');
  });

  it('integrates binary MessagePack storage cleanly with RedisService setBuffer/getBuffer', async () => {
    const redis = new RedisService();
    const payload = { sessionId: 'sess-buffer-1', xp: 4500, active: true };
    const { buffer } = serializer.encodeWithMetrics(payload);

    await redis.setBuffer('session:sess-buffer-1', buffer, 120);
    const stored = await redis.getBuffer('session:sess-buffer-1');
    expect(Buffer.isBuffer(stored)).toBe(true);
    expect(serializer.decode(stored)).toEqual(payload);
    await redis.onModuleDestroy();
  });
});
