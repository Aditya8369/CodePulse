import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitFabDarkContrastService } from './submit-fab-dark-contrast.service.ts';

test('SubmitFabDarkContrastService [L2-RESPONSIVE-MOBILE-029]', async (t) => {
  const service = new SubmitFabDarkContrastService();

  await t.test('delivers neon yellow and solid border in high-contrast mode', () => {
    const res = service.getFabThemeTokens(true);
    assert.equal(res.fabBg, '#facc15');
    assert.equal(res.fabColor, '#000000');
    assert.equal(res.fabBorder, '2px solid #ffffff');
  });
});
