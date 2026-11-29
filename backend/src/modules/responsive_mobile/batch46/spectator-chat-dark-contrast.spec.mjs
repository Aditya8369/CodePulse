import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpectatorChatDarkContrastService } from './spectator-chat-dark-contrast.service.ts';

test('SpectatorChatDarkContrastService [L2-RESPONSIVE-MOBILE-027]', async (t) => {
  const service = new SpectatorChatDarkContrastService();

  await t.test('returns high-contrast border and pure black sheet background', () => {
    const res = service.getSheetThemeTokens(true);
    assert.equal(res.borderTop, '2px solid #ffffff');
    assert.equal(res.backgroundColor, '#000000');
    assert.equal(res.contrastRatio, 21.0);
  });
});
