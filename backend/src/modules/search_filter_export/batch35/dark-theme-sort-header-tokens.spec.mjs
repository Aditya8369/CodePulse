import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeSortHeaderTokensService } from './dark-theme-sort-header-tokens.service.ts';

test('DarkThemeSortHeaderTokensService [L2-SEARCH-FILTER-EXPORT-022]', async (t) => {
  const service = new DarkThemeSortHeaderTokensService();

  await t.test('provides high-contrast active sorting column indicators', () => {
    const sorted = service.getHeaderTokens(true, true);
    assert.equal(sorted.bg, '#ffffff');
    assert.equal(sorted.text, '#000000');

    const unsorted = service.getHeaderTokens(false, true);
    assert.equal(unsorted.bg, '#000000');
    assert.equal(unsorted.arrowColor, '#facc15');
  });
});
