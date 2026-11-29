import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemePaginationTokensService } from './dark-theme-pagination-tokens.service.ts';

test('DarkThemePaginationTokensService [L2-SEARCH-FILTER-EXPORT-026]', async (t) => {
  const service = new DarkThemePaginationTokensService();

  await t.test('provides high-contrast dark theme tokens for pagination selector', () => {
    const tokens = service.getSelectMenuTokens(true);
    assert.equal(tokens.bg, '#000000');
    assert.equal(tokens.text, '#ffffff');
    assert.ok(tokens.contrastRatio >= 7.0);

    const standard = service.getSelectMenuTokens(false);
    assert.ok(standard.contrastRatio >= 7.0);
  });
});
