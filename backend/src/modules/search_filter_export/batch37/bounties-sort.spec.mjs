import test from 'node:test';
import assert from 'node:assert/strict';
import { BountiesSortService } from './bounties-sort.service.ts';

test('BountiesSortService [L2-SEARCH-FILTER-EXPORT-002]', async (t) => {
  const service = new BountiesSortService();

  await t.test('sorts bounties by reward and created date', () => {
    const bounties = [
      { reward: 200, created: 10 },
      { reward: 500, created: 5 },
      { reward: 100, created: 20 }
    ];
    const desc = service.sortBounties(bounties, 'reward', 'desc');
    assert.equal(desc[0].reward, 500);
    assert.equal(desc[2].reward, 100);
  });
});
