import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeDirtyModalTokensService } from './dark-theme-dirty-modal-tokens.service.ts';

test('DarkThemeDirtyModalTokensService [L2-FORMS-FEEDBACK-030]', async (t) => {
  const service = new DarkThemeDirtyModalTokensService();

  await t.test('provides high-contrast dark theme tokens for confirmation modal', () => {
    const hc = service.getModalTokens(true);
    assert.equal(hc.bg, '#000000');
    assert.equal(hc.border, '2px solid #ffffff');
    assert.ok(hc.contrastRatio >= 7.0);
  });
});
