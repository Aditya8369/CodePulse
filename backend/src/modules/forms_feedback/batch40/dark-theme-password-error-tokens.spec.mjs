import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemePasswordErrorTokensService } from './dark-theme-password-error-tokens.service.ts';

test('DarkThemePasswordErrorTokensService [L2-FORMS-FEEDBACK-027]', async (t) => {
  const service = new DarkThemePasswordErrorTokensService();

  await t.test('provides high-contrast error border and background in dark mode', () => {
    const err = service.getErrorTokens(true, true);
    assert.equal(err.border, '3px solid #f87171');
    assert.ok(err.contrastRatio >= 7.0);
  });
});
