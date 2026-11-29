import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeCsvButtonTokensService } from './dark-theme-csv-button-tokens.service.ts';

test('DarkThemeCsvButtonTokensService [L2-SEARCH-FILTER-EXPORT-023]', async (t) => {
  const service = new DarkThemeCsvButtonTokensService();

  await t.test('provides high-contrast dark theme export button styles', () => {
    const hc = service.getButtonTokens(true);
    assert.equal(hc.bg, '#000000');
    assert.equal(hc.border, '2px solid #ffffff');
    assert.equal(hc.focusRing, '3px solid #facc15');
    assert.ok(hc.contrastRatio >= 7.0);
  });
});
