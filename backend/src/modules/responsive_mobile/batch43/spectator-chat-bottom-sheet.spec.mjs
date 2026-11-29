import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpectatorChatBottomSheetService } from './spectator-chat-bottom-sheet.service.ts';

test('SpectatorChatBottomSheetService [L2-RESPONSIVE-MOBILE-057]', async (t) => {
  const service = new SpectatorChatBottomSheetService();

  await t.test('collapses chat into bottom sheet on small screens', () => {
    const mobile = service.resolveChatLayout(400, true);
    assert.equal(mobile.containerType, 'sliding-bottom-sheet');
    assert.ok(mobile.panelClasses.includes('translate-y-0'));
    assert.equal(mobile.maxHeightClass, 'max-h-[75vh]');
  });

  await t.test('uses side panel on desktop screens', () => {
    const desktop = service.resolveChatLayout(1024, true);
    assert.equal(desktop.containerType, 'side-panel');
    assert.ok(desktop.panelClasses.includes('w-80'));
  });
});
