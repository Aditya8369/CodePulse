import test from 'node:test';
import assert from 'node:assert/strict';
import { MultiColumnSortService } from './multi-column-sort.service.ts';

test('MultiColumnSortService [L2-SEARCH-FILTER-EXPORT-052]', async (t) => {
  const service = new MultiColumnSortService();

  await t.test('supports primary and secondary multi-column sorting', () => {
    const bounties = [
      { id: 1, reward: 500, title: 'Bug B' },
      { id: 2, reward: 1000, title: 'Feature A' },
      { id: 3, reward: 500, title: 'Bug A' }
    ];

    const sorted = service.sortItems(bounties, [
      { key: 'reward', direction: 'desc' },
      { key: 'title', direction: 'asc' }
    ]);

    assert.equal(sorted[0].id, 2); // 1000
    assert.equal(sorted[1].id, 3); // 500, 'Bug A'
    assert.equal(sorted[2].id, 1); // 500, 'Bug B'
  });

  await t.test('handles empty criteria and empty datasets gracefully', () => {
    assert.deepEqual(service.sortItems([], [{ key: 'id', direction: 'asc' }]), []);
    const items = [{ id: 1 }];
    assert.deepEqual(service.sortItems(items, []), [{ id: 1 }]);
  });
});
