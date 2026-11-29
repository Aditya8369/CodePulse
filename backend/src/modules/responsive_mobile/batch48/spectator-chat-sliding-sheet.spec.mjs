import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpectatorChatSlidingSheetService } from './spectator-chat-sliding-sheet.service.ts';

test('SpectatorChatSlidingSheetService [L2-RESPONSIVE-MOBILE-007]', async (t) => {
  const service = new SpectatorChatSlidingSheetService();

  await t.test('computes sliding sheet transform classes', () => {
    const open = service.getSheetState(375, true);
    assert.equal(open.isSlidingSheet, true);
    assert.equal(open.cssTransform, 'translate-y-0');

    const closed = service.getSheetState(375, false);
    assert.equal(closed.cssTransform, 'translate-y-full');
  });
});
