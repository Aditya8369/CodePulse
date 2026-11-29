import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeCmdkTokensService } from './dark-theme-cmdk-tokens.service.ts';

test('DarkThemeCmdkTokensService [L2-SEARCH-FILTER-EXPORT-025]', async (t) => {
  const service = new DarkThemeCmdkTokensService();

  await t.test('provides high-contrast dark theme palette tokens', () => {
    const hc = service.getModalTokens(true);
    assert.equal(hc.containerBg, '#000000');
    assert.equal(hc.containerBorder, '2px solid #ffffff');
    assert.ok(hc.contrastRatio >= 7.0);

    const std = service.getModalTokens(false);
    assert.ok(std.contrastRatio >= 7.0);
  });
});
