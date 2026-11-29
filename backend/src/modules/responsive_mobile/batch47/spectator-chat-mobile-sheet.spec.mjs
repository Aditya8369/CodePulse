import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpectatorChatMobileSheetService } from './spectator-chat-mobile-sheet.service.ts';

test('SpectatorChatMobileSheetService [L2-RESPONSIVE-MOBILE-017]', async (t) => {
  const service = new SpectatorChatMobileSheetService();

  await t.test('adapts placement across phone, tablet, and desktop', () => {
    assert.equal(service.getSheetPlacement(375).placement, 'bottom-sheet');
    assert.equal(service.getSheetPlacement(768).placement, 'side-drawer');
    assert.equal(service.getSheetPlacement(1280).placement, 'embedded-sidebar');
  });
});
