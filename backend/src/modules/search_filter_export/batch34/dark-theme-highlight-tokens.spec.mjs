import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeHighlightTokensService } from './dark-theme-highlight-tokens.service.ts';

test('DarkThemeHighlightTokensService [L2-SEARCH-FILTER-EXPORT-028]', async (t) => {
  const service = new DarkThemeHighlightTokensService();

  await t.test('provides vivid high-contrast highlight tokens against dark backgrounds', () => {
    const hc = service.getHighlightTokens(true);
    assert.equal(hc.bg, '#facc15');
    assert.equal(hc.text, '#000000');
    assert.ok(hc.contrastRatio >= 7.0);

    const normal = service.getHighlightTokens(false);
    assert.ok(normal.contrastRatio >= 7.0);
  });
});
