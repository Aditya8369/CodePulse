import test from 'node:test';
import assert from 'node:assert/strict';
import { ActiveFiltersResetService } from './active-filters-reset.service.ts';

test('ActiveFiltersResetService [L2-SEARCH-FILTER-EXPORT-010]', async (t) => {
  const service = new ActiveFiltersResetService();

  await t.test('detects active filters against default state and executes clean reset', () => {
    const defaults = { lang: 'all', diff: 'all', tags: [] };
    const active = { lang: 'ts', diff: 'all', tags: ['ui'] };

    const status = service.computeFilterStatus(active, defaults);
    assert.equal(status.canClear, true);
    assert.equal(status.activeCount, 2);
    assert.deepEqual(status.modifiedKeys, ['lang', 'tags']);

    const reset = service.resetFilters(defaults);
    assert.deepEqual(reset, defaults);
  });
});
