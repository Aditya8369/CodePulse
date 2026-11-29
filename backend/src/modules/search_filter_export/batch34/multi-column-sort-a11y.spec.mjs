import test from 'node:test';
import assert from 'node:assert/strict';
import { MultiColumnSortA11yService } from './multi-column-sort-a11y.service.ts';

test('MultiColumnSortA11yService [L2-SEARCH-FILTER-EXPORT-032]', async (t) => {
  const service = new MultiColumnSortA11yService();

  await t.test('generates aria-sort attributes with priority annotation', () => {
    const sorted = service.getHeaderSortAttributes('Bounty Reward', 'desc', 1);
    assert.equal(sorted['role'], 'columnheader');
    assert.equal(sorted['aria-sort'], 'descending');
    assert.ok(sorted['aria-label'].includes('sort priority 1'));

    const unsorted = service.getHeaderSortAttributes('Title', null);
    assert.equal(unsorted['aria-sort'], 'none');
  });
});
