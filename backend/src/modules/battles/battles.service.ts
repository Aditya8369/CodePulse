import type {
  BatchPersistenceStats,
  RingBufferSlotMetadata,
} from '../../common/concurrency/disruptor-ring-buffer';

export interface PersistedBattleEventBatch {
  batchId: string;
  roomId: string;
  events: RingBufferSlotMetadata[];
  persistedAt: string;
}

export interface BatchStoreAdapter {
  writeBatch: (batch: PersistedBattleEventBatch) => Promise<void> | void;
}

export class BattlesService {
  private readonly persistedBatches: PersistedBattleEventBatch[] = [];
  private totalEventsIngested = 0;

  constructor(private readonly storeAdapter?: BatchStoreAdapter) {}

  async persistEventBatch(
    roomId: string,
    events: RingBufferSlotMetadata[],
  ): Promise<PersistedBattleEventBatch | null> {
    if (events.length === 0) return null;

    const batch: PersistedBattleEventBatch = {
      batchId: `batch-${this.persistedBatches.length + 1}`,
      roomId,
      events,
      persistedAt: new Date().toISOString(),
    };

    if (this.storeAdapter) {
      await this.storeAdapter.writeBatch(batch);
    }

    this.persistedBatches.push(batch);
    this.totalEventsIngested += events.length;
    return batch;
  }

  getPersistenceStats(): BatchPersistenceStats {
    const totalBatchesFlushed = this.persistedBatches.length;
    const directPerEventWritesAvoided = Math.max(0, this.totalEventsIngested - totalBatchesFlushed);
    const estimatedIopsReductionPercent =
      this.totalEventsIngested === 0
        ? 0
        : Number(
            ((directPerEventWritesAvoided / this.totalEventsIngested) * 100).toFixed(2),
          );

    return {
      totalEventsIngested: this.totalEventsIngested,
      totalBatchesFlushed,
      directPerEventWritesAvoided,
      estimatedIopsReductionPercent,
    };
  }

  getPersistedBatches(): readonly PersistedBattleEventBatch[] {
    return this.persistedBatches;
  }
}
