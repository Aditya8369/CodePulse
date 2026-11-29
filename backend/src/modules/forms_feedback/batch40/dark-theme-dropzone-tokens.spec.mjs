import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeDropzoneTokensService } from './dark-theme-dropzone-tokens.service.ts';

test('DarkThemeDropzoneTokensService [L2-FORMS-FEEDBACK-029]', async (t) => {
  const service = new DarkThemeDropzoneTokensService();

  await t.test('provides neon amber accent in high-contrast mode during drag over', () => {
    const active = service.getDropzoneTokens(true, true);
    assert.equal(active.border, '3px solid #facc15');
    assert.equal(active.bg, '#000000');
  });
});
