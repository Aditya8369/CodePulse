import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeDebounceSpinnerTokensService } from './dark-theme-debounce-spinner-tokens.service.ts';

test('DarkThemeDebounceSpinnerTokensService [L2-SEARCH-FILTER-EXPORT-021]', async (t) => {
  const service = new DarkThemeDebounceSpinnerTokensService();

  await t.test('provides high-contrast spinner tokens for search loading states', () => {
    const tokens = service.getSpinnerTokens(true);
    assert.equal(tokens.indicatorColor, '#facc15');
    assert.equal(tokens.borderWidth, 3);
    assert.ok(tokens.contrastRatio >= 7.0);
  });
});
