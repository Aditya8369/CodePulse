import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
  Optional,
} from '@nestjs/common';

export type PredictionPoolStatus = 'OPEN' | 'CLOSED' | 'SETTLED';

export interface PredictionOddsSnapshot {
  poolId: string;
  battleId: string;
  status: PredictionPoolStatus;
  totalPool: number;
  totalPlayer1Staked: number;
  totalPlayer2Staked: number;
  player1OddsMultiplier: number;
  player2OddsMultiplier: number;
  player1SharePercent: number;
  player2SharePercent: number;
  burnRatePercent: number;
  updatedAt: string;
}

export interface PredictionStakeEntry {
  id: string;
  poolId: string;
  userId: string;
  chosenPlayerId: string;
  amount: number;
  payout: number;
  createdAt: Date;
}

export interface MatchPredictionPoolRecord {
  id: string;
  battleId: string;
  player1Id: string;
  player2Id: string;
  totalPlayer1Staked: number;
  totalPlayer2Staked: number;
  status: PredictionPoolStatus;
  battleStartedAt: Date;
  lockedAt?: Date;
  settledAt?: Date;
  winnerId?: string;
  stakes: PredictionStakeEntry[];
}

export interface PredictionSettlementResult {
  poolId: string;
  battleId: string;
  winnerId: string | null;
  totalPool: number;
  platformBurnXp: number;
  distributablePool: number;
  payoutsByUserId: Record<string, number>;
  refunded: boolean;
  settledAt: string;
}

export type OddsBroadcaster = (
  event: 'prediction:odds_update',
  payload: PredictionOddsSnapshot,
) => void;

const BETTING_GRACE_WINDOW_MS = 3 * 60 * 1000; // 3 minutes
const PLATFORM_BURN_RATE = 0.05; // 5% XP burn

/**
 * Spectator Match Prediction Market & Pari-Mutuel In-Game XP Staking Engine.
 * Supports dynamic odds calculation, 3-minute automatic stake lock, 5% XP burn,
 * proportional winner payouts, and real-time `prediction:odds_update` WebSocket events.
 */
@Injectable()
export class PredictionMarketService {
  private readonly logger = new Logger(PredictionMarketService.name);
  private readonly pools = new Map<string, MatchPredictionPoolRecord>();
  private readonly poolByBattle = new Map<string, string>();
  private broadcaster?: OddsBroadcaster;

  constructor(@Optional() broadcaster?: OddsBroadcaster) {
    this.broadcaster = broadcaster;
  }

  setBroadcaster(broadcaster: OddsBroadcaster): void {
    this.broadcaster = broadcaster;
  }

  /**
   * Initializes an OPEN spectator prediction pool for an active battle.
   */
  openPool(
    battleId: string,
    player1Id: string,
    player2Id: string,
    battleStartedAt = new Date(),
  ): MatchPredictionPoolRecord {
    if (!battleId || !player1Id || !player2Id || player1Id === player2Id) {
      throw new BadRequestException('Valid battleId and distinct player IDs are required');
    }
    const existingId = this.poolByBattle.get(battleId);
    if (existingId) {
      return this.pools.get(existingId)!;
    }

    const pool: MatchPredictionPoolRecord = {
      id: `pool_${battleId}_${Date.now()}`,
      battleId,
      player1Id,
      player2Id,
      totalPlayer1Staked: 0,
      totalPlayer2Staked: 0,
      status: 'OPEN',
      battleStartedAt,
      stakes: [],
    };
    this.pools.set(pool.id, pool);
    this.poolByBattle.set(battleId, pool.id);
    return pool;
  }

  /**
   * Computes current Pari-Mutuel multipliers (net of 5% platform XP burn).
   */
  calculateOdds(poolId: string): PredictionOddsSnapshot {
    const pool = this.requirePool(poolId);
    const totalPool = pool.totalPlayer1Staked + pool.totalPlayer2Staked;
    const netFactor = 1 - PLATFORM_BURN_RATE;

    const p1Share =
      totalPool > 0 ? Math.round((pool.totalPlayer1Staked / totalPool) * 10000) / 100 : 50;
    const p2Share =
      totalPool > 0 ? Math.round((pool.totalPlayer2Staked / totalPool) * 10000) / 100 : 50;

    const p1Odds =
      pool.totalPlayer1Staked > 0
        ? Math.max(1, Math.round(((totalPool * netFactor) / pool.totalPlayer1Staked) * 100) / 100)
        : 2.0;
    const p2Odds =
      pool.totalPlayer2Staked > 0
        ? Math.max(1, Math.round(((totalPool * netFactor) / pool.totalPlayer2Staked) * 100) / 100)
        : 2.0;

    return {
      poolId: pool.id,
      battleId: pool.battleId,
      status: pool.status,
      totalPool,
      totalPlayer1Staked: pool.totalPlayer1Staked,
      totalPlayer2Staked: pool.totalPlayer2Staked,
      player1OddsMultiplier: p1Odds,
      player2OddsMultiplier: p2Odds,
      player1SharePercent: p1Share,
      player2SharePercent: p2Share,
      burnRatePercent: PLATFORM_BURN_RATE * 100,
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * Places a spectator XP stake and emits live `prediction:odds_update` over WebSockets.
   * Automatically locks betting once 3 minutes have elapsed since battle start.
   */
  placeStake(
    poolId: string,
    userId: string,
    chosenPlayerId: string,
    amount: number,
    nowMs = Date.now(),
  ): { stake: PredictionStakeEntry; odds: PredictionOddsSnapshot } {
    const pool = this.requirePool(poolId);

    if (pool.status === 'SETTLED') {
      throw new BadRequestException('Prediction pool is already settled');
    }

    const elapsedMs = nowMs - pool.battleStartedAt.getTime();
    if (elapsedMs > BETTING_GRACE_WINDOW_MS) {
      this.lockPool(pool.id, new Date(nowMs));
    }

    if (pool.status !== 'OPEN') {
      throw new BadRequestException(
        'Betting window is locked (3-minute grace period after battle start elapsed)',
      );
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      throw new BadRequestException('Stake amount must be a positive integer of XP');
    }

    if (chosenPlayerId !== pool.player1Id && chosenPlayerId !== pool.player2Id) {
      throw new BadRequestException('chosenPlayerId must match one of the battle participants');
    }

    const stake: PredictionStakeEntry = {
      id: `stake_${Date.now()}_${pool.stakes.length + 1}`,
      poolId: pool.id,
      userId,
      chosenPlayerId,
      amount,
      payout: 0,
      createdAt: new Date(nowMs),
    };

    pool.stakes.push(stake);
    if (chosenPlayerId === pool.player1Id) {
      pool.totalPlayer1Staked += amount;
    } else {
      pool.totalPlayer2Staked += amount;
    }

    const odds = this.calculateOdds(pool.id);
    this.broadcaster?.('prediction:odds_update', odds);
    return { stake, odds };
  }

  /**
   * Transitions an OPEN pool to CLOSED so no further stakes are accepted.
   */
  lockPool(poolId: string, lockedAt = new Date()): PredictionOddsSnapshot {
    const pool = this.requirePool(poolId);
    if (pool.status === 'OPEN') {
      pool.status = 'CLOSED';
      pool.lockedAt = lockedAt;
      const snapshot = this.calculateOdds(pool.id);
      this.broadcaster?.('prediction:odds_update', snapshot);
      return snapshot;
    }
    return this.calculateOdds(pool.id);
  }

  /**
   * Settles the match prediction pool with a 5% XP burn and proportional payouts
   * to winning predictors. Refunds stakes in full if no predictors backed the winner.
   */
  settlePool(poolId: string, winnerId: string): PredictionSettlementResult {
    const pool = this.requirePool(poolId);
    if (pool.status === 'SETTLED') {
      throw new BadRequestException('Prediction pool has already been settled');
    }
    if (winnerId !== pool.player1Id && winnerId !== pool.player2Id) {
      throw new BadRequestException('winnerId must be a participant in this battle');
    }

    const totalPool = pool.totalPlayer1Staked + pool.totalPlayer2Staked;
    const winningPool =
      winnerId === pool.player1Id ? pool.totalPlayer1Staked : pool.totalPlayer2Staked;
    const settledAt = new Date();
    const payoutsByUserId: Record<string, number> = {};

    // Edge case: nobody backed the winner (or pool empty) -> refund stakes cleanly
    if (winningPool === 0 || totalPool === 0) {
      for (const s of pool.stakes) {
        s.payout = s.amount;
        payoutsByUserId[s.userId] = (payoutsByUserId[s.userId] ?? 0) + s.amount;
      }
      pool.status = 'SETTLED';
      pool.winnerId = winnerId;
      pool.settledAt = settledAt;

      const odds = this.calculateOdds(pool.id);
      this.broadcaster?.('prediction:odds_update', odds);

      return {
        poolId: pool.id,
        battleId: pool.battleId,
        winnerId,
        totalPool,
        platformBurnXp: 0,
        distributablePool: totalPool,
        payoutsByUserId,
        refunded: true,
        settledAt: settledAt.toISOString(),
      };
    }

    const platformBurnXp = Math.floor(totalPool * PLATFORM_BURN_RATE);
    const distributablePool = totalPool - platformBurnXp;
    const winningStakes = pool.stakes.filter((s) => s.chosenPlayerId === winnerId);

    let distributedSum = 0;
    winningStakes.forEach((stake, index) => {
      const payout =
        index === winningStakes.length - 1
          ? distributablePool - distributedSum
          : Math.floor((stake.amount / winningPool) * distributablePool);
      stake.payout = payout;
      distributedSum += payout;
      payoutsByUserId[stake.userId] = (payoutsByUserId[stake.userId] ?? 0) + payout;
    });

    pool.status = 'SETTLED';
    pool.winnerId = winnerId;
    pool.settledAt = settledAt;
    this.logger.log(
      `Settled prediction pool ${pool.id} (total=${totalPool}, burn=${platformBurnXp}, distributed=${distributedSum})`,
    );

    const odds = this.calculateOdds(pool.id);
    this.broadcaster?.('prediction:odds_update', odds);

    return {
      poolId: pool.id,
      battleId: pool.battleId,
      winnerId,
      totalPool,
      platformBurnXp,
      distributablePool,
      payoutsByUserId,
      refunded: false,
      settledAt: settledAt.toISOString(),
    };
  }

  private requirePool(poolId: string): MatchPredictionPoolRecord {
    const pool = this.pools.get(poolId);
    if (!pool) {
      throw new NotFoundException(`Prediction pool ${poolId} not found`);
    }
    return pool;
  }
}
