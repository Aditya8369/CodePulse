import test from 'node:test';
import assert from 'node:assert/strict';
import { LeaderboardCsvService } from './leaderboard-csv.service.ts';

test('LeaderboardCsvService [L2-SEARCH-FILTER-EXPORT-003]', async (t) => {
  const service = new LeaderboardCsvService();

  await t.test('generates valid escaped CSV string', () => {
    const csv = service.generateCsv([{ rank: 1, user: 'dev "one"', points: 500 }]);
    assert.ok(csv.includes('1,"dev ""one""",500'));
  });
});
