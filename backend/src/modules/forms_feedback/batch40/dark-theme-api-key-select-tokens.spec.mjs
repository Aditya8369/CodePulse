import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeApiKeySelectTokensService } from './dark-theme-api-key-select-tokens.service.ts';

test('DarkThemeApiKeySelectTokensService [L2-FORMS-FEEDBACK-028]', async (t) => {
  const service = new DarkThemeApiKeySelectTokensService();

  await t.test('supplies high-contrast dark theme tokens for API key select menu', () => {
    const tokens = service.getSelectTokens(true);
    assert.equal(tokens.bg, '#000000');
    assert.equal(tokens.border, '2px solid #ffffff');
    assert.ok(tokens.contrastRatio >= 7.0);
  });
});
