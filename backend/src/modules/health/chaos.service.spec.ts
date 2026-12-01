import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { BattlesGateway } from '../battles/battles.gateway';
import {
  AdminChaosController,
  ChaosService,
  ManagedSocketConnection,
} from './chaos.service';

describe('ChaosService & BattlesGateway Resilience Suite (Issue #411)', () => {
  it('blocks chaos injection and admin controller strictly in production environments', () => {
    const prodChaos = new ChaosService('production');
    const controller = new AdminChaosController(prodChaos);

    expect(() => prodChaos.injectFault({ faultType: 'LATENCY_SPIKE' })).toThrow(
      ForbiddenException,
    );
    expect(() =>
      controller.inject('staging-chaos-secret-token', { faultType: 'REDIS_PARTITION' }),
    ).toThrow(ForbiddenException);
    expect(prodChaos.isRedisPartitioned()).toBe(false);
  });

  it('requires valid x-chaos-secret token on POST /admin/chaos/inject in staging', () => {
    const stagingChaos = new ChaosService('staging');
    const controller = new AdminChaosController(stagingChaos);

    expect(() =>
      controller.inject('wrong-secret', { faultType: 'LATENCY_SPIKE' }),
    ).toThrow(UnauthorizedException);

    const fault = controller.inject('staging-chaos-secret-token', {
      faultType: 'LATENCY_SPIKE',
      latencyMs: 2000,
    });
    expect(fault.faultType).toBe('LATENCY_SPIKE');
    expect(fault.latencyMs).toBe(2000);
  });

  it('simulates LATENCY_SPIKE (2000ms), SOCKET_DISCONNECT_BURST (50%), and REDIS_PARTITION with BattlesGateway RTO <= 30s and RPO = 0', async () => {
    const chaos = new ChaosService('test');
    const alerts: string[] = [];
    const gateway = new BattlesGateway(undefined, (res) => alerts.push(res.battleId));

    // 1. Inject 2000ms DB latency spike using deterministic mock sleep
    const latencyFault = chaos.injectFault({ faultType: 'LATENCY_SPIKE', latencyMs: 2000 });
    const sleptDurations: number[] = [];
    const appliedDelay = await chaos.maybeApplyDatabaseLatency(async (ms) => {
      sleptDurations.push(ms);
    });
    expect(appliedDelay).toBe(2000);
    expect(sleptDurations).toEqual([2000]);

    // Feed live battle packets into BattlesGateway during latency fault
    const packetAck = gateway.onKeystrokeBatch({
      battleId: 'battle-chaos-01',
      playerId: 'player-a',
      events: [
        { type: 'key_down', key: 'c', timestampUs: 100_000 },
        { type: 'key_up', key: 'c', timestampUs: 140_000 },
      ],
    });
    expect(packetAck.accepted).toBe(true);
    await gateway.flushPendingAnalyses();

    // 2. Inject 50% Socket Disconnect Burst across 10 active connections
    chaos.clearAllFaults();
    const burstFault = chaos.injectFault({
      faultType: 'SOCKET_DISCONNECT_BURST',
      dropRatio: 0.5,
      battleId: 'battle-chaos-01',
    });
    const connections: ManagedSocketConnection[] = Array.from({ length: 10 }, (_, idx) => ({
      socketId: `sock-${idx}`,
      battleId: 'battle-chaos-01',
      connected: true,
    }));

    const { dropped, surviving } = chaos.applySocketDisconnectBurst(connections);
    expect(dropped).toHaveLength(5);
    expect(surviving).toHaveLength(5);

    // 3. Inject Redis partition
    const redisFault = chaos.injectFault({ faultType: 'REDIS_PARTITION' });
    expect(chaos.isRedisPartitioned()).toBe(true);

    // Verify recovery within 30s RTO and RPO = 0 (no state checksum divergence)
    const sla = chaos.recoverAndVerifySla(
      burstFault.faultId,
      connections,
      'sha256:room-state-intact',
      'sha256:room-state-intact',
      burstFault.injectedAt + 4200,
    );
    expect(sla.recovered).toBe(true);
    expect(sla.rtoMs).toBeLessThanOrEqual(30_000);
    expect(sla.rpoLostFrames).toBe(0);
    expect(sla.slaPassed).toBe(true);
    expect(sla.reconnectedSockets).toBe(5);
    expect(connections.every((c) => c.connected)).toBe(true);

    chaos.recoverAndVerifySla(
      redisFault.faultId,
      connections,
      'sha256:ok',
      'sha256:ok',
      redisFault.injectedAt + 1200,
    );
    expect(chaos.isRedisPartitioned()).toBe(false);
    expect(chaos.getActiveFaults()).toHaveLength(0);
    expect(latencyFault.faultId).toBeTruthy();
  });
});
