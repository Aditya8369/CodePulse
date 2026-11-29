import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeFilterTokensService } from './dark-theme-filter-tokens.service.ts';

test('DarkThemeFilterTokensService [L2-SEARCH-FILTER-EXPORT-030]', async (t) => {
  const service = new DarkThemeFilterTokensService();

  await t.test('provides high-contrast dark theme tokens satisfying >= 7:1 ratio', () => {
    const tokens = service.getClearButtonThemeTokens(true);
    assert.equal(tokens.bg, '#000000');
    assert.equal(tokens.text, '#ffffff');
    assert.ok(tokens.contrastRatio >= 7.0);

    const standard = service.getClearButtonThemeTokens(false);
    assert.ok(standard.contrastRatio >= 7.0);
  });
});
