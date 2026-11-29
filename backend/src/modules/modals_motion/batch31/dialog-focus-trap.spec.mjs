import test from 'node:test';
import assert from 'node:assert/strict';
import { DialogFocusTrapService } from './dialog-focus-trap.service.ts';

test('DialogFocusTrapService [L2-MODAL-A11Y-MOTION-001]', async (t) => {
  const trap = new DialogFocusTrapService();

  await t.test('cycles focus forward with Tab and backwards with Shift+Tab', () => {
    assert.equal(trap.getNextFocusIndex(0, 3, false), 1);
    assert.equal(trap.getNextFocusIndex(2, 3, false), 0);
    assert.equal(trap.getNextFocusIndex(0, 3, true), 2);
    assert.equal(trap.getNextFocusIndex(2, 3, true), 1);
    assert.equal(trap.getNextFocusIndex(0, 0, false), -1);
  });

  await t.test('manages focus session and triggers restore target on deactivation', () => {
    const session = trap.createFocusSession('open-btn');
    const act = session.activate('dialog-1');
    assert.equal(act.activeTrapId, 'dialog-1');
    const deact = session.deactivate();
    assert.equal(deact.restoredElementId, 'open-btn');
  });
});
