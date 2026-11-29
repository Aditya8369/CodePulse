import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LeaderboardTableOverflowService } from './leaderboard-table-overflow.service.ts';

test('LeaderboardTableOverflowService [L2-RESPONSIVE-MOBILE-052]', async (t) => {
  const service = new LeaderboardTableOverflowService();

  await t.test('wraps ranking table in overflow-x-auto container', () => {
    const res = service.getWrapperProps(400);
    assert.ok(res.wrapperClass.includes('overflow-x-auto'));
    assert.equal(res.hasScrollAffordance, true);
    assert.equal(res.minTableWidthPx, 640);
  });
});
