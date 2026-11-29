import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeSearchDropdownTokensService } from './dark-theme-search-dropdown-tokens.service.ts';

test('DarkThemeSearchDropdownTokensService [L2-SEARCH-FILTER-EXPORT-029]', async (t) => {
  const service = new DarkThemeSearchDropdownTokensService();

  await t.test('provides high-contrast inversion on hover in dark theme', () => {
    const idle = service.getItemTokens(false, true);
    assert.equal(idle.bg, '#000000');
    assert.equal(idle.text, '#ffffff');

    const hovered = service.getItemTokens(true, true);
    assert.equal(hovered.bg, '#ffffff');
    assert.equal(hovered.text, '#000000');
  });
});
