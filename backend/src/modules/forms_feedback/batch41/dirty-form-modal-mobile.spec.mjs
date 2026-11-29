import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DirtyFormModalMobileService } from './dirty-form-modal-mobile.service.ts';

test('DirtyFormModalMobileService [L2-FORMS-FEEDBACK-020]', async (t) => {
  const service = new DirtyFormModalMobileService();

  await t.test('does not show dialog when form is clean', () => {
    const layout = service.resolveDialogLayout(false, 375);
    assert.equal(layout.shouldShowModal, false);
  });

  await t.test('adapts to bottom-sheet on mobile viewport and dialog on tablet', () => {
    const mobile = service.resolveDialogLayout(true, 375);
    assert.equal(mobile.shouldShowModal, true);
    assert.equal(mobile.presentationType, 'bottom-sheet');
    assert.equal(mobile.hasTouchDismissGuard, true);

    const tablet = service.resolveDialogLayout(true, 768);
    assert.equal(tablet.presentationType, 'dialog');
    assert.equal(tablet.widthClass, 'max-w-md rounded-lg');
  });
});
