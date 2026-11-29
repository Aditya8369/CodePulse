import test from 'node:test';
import assert from 'node:assert/strict';
import { ActiveFiltersClearManager } from './active-filters-clear-manager.service.ts';

test('ActiveFiltersClearManager [L2-SEARCH-FILTER-EXPORT-060]', async (t) => {
  const manager = new ActiveFiltersClearManager();

  await t.test('detects active filters correctly', () => {
    assert.equal(manager.hasActiveFilters({ language: null, difficulty: null, status: null, tags: [], search: '' }), false);
    assert.equal(manager.hasActiveFilters({ language: 'TypeScript' }), true);
    assert.equal(manager.hasActiveFilters({ tags: ['frontend'] }), true);
    assert.equal(manager.hasActiveFilters({ search: '  keyword  ' }), true);
  });

  await t.test('clears all filters back to default empty state', () => {
    const cleared = manager.clearAllFilters();
    assert.equal(manager.hasActiveFilters(cleared), false);
    assert.deepEqual(cleared.tags, []);
  });

  await t.test('handles empty dataset safely', () => {
    const res = manager.filterDataset([], { language: 'Rust' }, () => true);
    assert.deepEqual(res, []);
  });
});
