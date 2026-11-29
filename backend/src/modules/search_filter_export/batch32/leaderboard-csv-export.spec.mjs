import test from 'node:test';
import assert from 'node:assert/strict';
import { LeaderboardCsvExportService } from './leaderboard-csv-export.service.ts';

test('LeaderboardCsvExportService [L2-SEARCH-FILTER-EXPORT-053]', async (t) => {
  const service = new LeaderboardCsvExportService();

  await t.test('formats CSV table and handles escaping of commas and quotes', () => {
    const rows = [
      { rank: 1, username: 'alice, the great', score: 1200, solvedCount: 15, tier: 'Diamond' },
      { rank: 2, username: 'bob "builder"', score: 950, solvedCount: 10, tier: 'Gold' }
    ];
    const csv = service.generateCsvContent(rows);
    assert.ok(csv.includes('"alice, the great"'));
    assert.ok(csv.includes('"bob ""builder"""'));
    assert.ok(csv.startsWith('Rank,Username,Score,Solved Count,Tier'));
  });

  await t.test('handles empty leaderboard dataset gracefully', () => {
    const csv = service.generateCsvContent([]);
    assert.equal(csv, 'Rank,Username,Score,Solved Count,Tier');
  });

  await t.test('generates date-stamped filename', () => {
    const fn = service.generateExportFilename('nsoc-2026');
    assert.ok(fn.startsWith('nsoc-2026_standings_'));
    assert.ok(fn.endsWith('.csv'));
  });
});
