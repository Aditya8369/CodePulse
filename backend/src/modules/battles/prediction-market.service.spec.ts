import { BadRequestException } from '@nestjs/common';
import { PredictionMarketService, PredictionOddsSnapshot } from './prediction-market.service';

describe('PredictionMarketService (Issue #406)', () => {
  it('calculates Pari-Mutuel odds dynamically and broadcasts prediction:odds_update', () => {
    const events: Array<{ event: string; payload: PredictionOddsSnapshot }> = [];
    const market = new PredictionMarketService((event, payload) => {
      events.push({ event, payload });
    });

    const start = new Date('2026-12-01T10:00:00.000Z');
    const pool = market.openPool('battle-500', 'p1', 'p2', start);

    const first = market.placeStake(pool.id, 'spec-1', 'p1', 300, start.getTime() + 10_000);
    expect(first.odds.totalPool).toBe(300);
    expect(first.odds.player1SharePercent).toBe(100);
    expect(events).toHaveLength(1);
    expect(events[0].event).toBe('prediction:odds_update');

    const second = market.placeStake(pool.id, 'spec-2', 'p2', 700, start.getTime() + 20_000);
    expect(second.odds.totalPool).toBe(1000);
    expect(second.odds.player1SharePercent).toBe(30);
    expect(second.odds.player2SharePercent).toBe(70);
    // Distributable after 5% burn = 950 -> p1 multiplier = 950/300 = 3.17, p2 = 950/700 = 1.36
    expect(second.odds.player1OddsMultiplier).toBe(3.17);
    expect(second.odds.player2OddsMultiplier).toBe(1.36);
    expect(events).toHaveLength(2);
  });

  it('automatically locks betting window 3 minutes after battle commencement', () => {
    const market = new PredictionMarketService();
    const start = new Date('2026-12-01T10:00:00.000Z');
    const pool = market.openPool('battle-501', 'p1', 'p2', start);

    // At 2m59s -> allowed
    market.placeStake(pool.id, 'spec-early', 'p1', 100, start.getTime() + 179_000);

    // At 3m01s -> automatically locked and rejected
    expect(() =>
      market.placeStake(pool.id, 'spec-late', 'p2', 200, start.getTime() + 181_000),
    ).toThrow(BadRequestException);
    expect(market.calculateOdds(pool.id).status).toBe('CLOSED');
  });

  it('distributes winnings proportionally with 5% platform XP burn and validates edge cases', () => {
    const market = new PredictionMarketService();
    const start = new Date('2026-12-01T10:00:00.000Z');
    const pool = market.openPool('battle-502', 'p1', 'p2', start);

    market.placeStake(pool.id, 'win-a', 'p1', 100, start.getTime() + 5_000);
    market.placeStake(pool.id, 'win-b', 'p1', 300, start.getTime() + 10_000);
    market.placeStake(pool.id, 'loser-c', 'p2', 600, start.getTime() + 15_000);

    // Total pool = 1000, 5% burn = 50, distributable = 950
    // win-a share = 100/400 * 950 = 237 (floor), win-b gets remainder = 713 -> sum = 950
    const settlement = market.settlePool(pool.id, 'p1');
    expect(settlement.totalPool).toBe(1000);
    expect(settlement.platformBurnXp).toBe(50);
    expect(settlement.distributablePool).toBe(950);
    expect(settlement.payoutsByUserId['win-a'] + settlement.payoutsByUserId['win-b']).toBe(950);
    expect(settlement.payoutsByUserId['loser-c']).toBeUndefined();
    expect(settlement.refunded).toBe(false);

    // Reject duplicate settlement & invalid stake inputs
    expect(() => market.settlePool(pool.id, 'p1')).toThrow(BadRequestException);

    const pool2 = market.openPool('battle-503', 'p1', 'p2', start);
    expect(() => market.placeStake(pool2.id, 'u1', 'p1', -50, start.getTime())).toThrow(
      BadRequestException,
    );
    expect(() => market.placeStake(pool2.id, 'u1', 'unknown', 50, start.getTime())).toThrow(
      BadRequestException,
    );

    // Unbacked winner refunds all stakes
    market.placeStake(pool2.id, 'u1', 'p1', 250, start.getTime() + 1000);
    const refund = market.settlePool(pool2.id, 'p2');
    expect(refund.refunded).toBe(true);
    expect(refund.platformBurnXp).toBe(0);
    expect(refund.payoutsByUserId['u1']).toBe(250);
  });
});
