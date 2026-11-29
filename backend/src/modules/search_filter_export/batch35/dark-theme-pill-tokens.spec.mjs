import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemePillTokensService } from './dark-theme-pill-tokens.service.ts';

test('DarkThemePillTokensService [L2-SEARCH-FILTER-EXPORT-024]', async (t) => {
  const service = new DarkThemePillTokensService();

  await t.test('inverts selected filter pill in high-contrast dark mode', () => {
    const sel = service.getPillTokens(true, true);
    assert.equal(sel.bg, '#ffffff');
    assert.equal(sel.text, '#000000');

    const unsel = service.getPillTokens(false, true);
    assert.equal(unsel.bg, '#000000');
    assert.equal(unsel.text, '#ffffff');
  });
});
