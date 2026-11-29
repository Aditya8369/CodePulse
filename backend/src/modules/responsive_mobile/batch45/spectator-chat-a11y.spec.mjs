import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpectatorChatA11yService } from './spectator-chat-a11y.service.ts';

test('SpectatorChatA11yService [L2-RESPONSIVE-MOBILE-037]', async (t) => {
  const service = new SpectatorChatA11yService();

  await t.test('provides accessible role and expanded states for bottom sheet', () => {
    const open = service.getBottomSheetA11yProps(true);
    assert.equal(open.role, 'region');
    assert.equal(open.ariaLabel, 'Spectator Chat');
    assert.equal(open.ariaExpanded, true);

    const closed = service.getBottomSheetA11yProps(false);
    assert.equal(closed.ariaExpanded, false);
  });
});
