import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ToastNotificationMobileViewportService } from './toast-notification-mobile-viewport.service.ts';

test('ToastNotificationMobileViewportService [L2-FORMS-FEEDBACK-014]', async (t) => {
  const service = new ToastNotificationMobileViewportService();

  await t.test('positions toasts at top-center on mobile', () => {
    const mobile = service.getToastPosition('success', 'Saved', 375);
    assert.equal(mobile.position, 'top-center');
    assert.equal(mobile.fullWidthBanner, true);
    assert.equal(mobile.enableSwipeToDismiss, true);
  });

  await t.test('positions toasts at bottom-right on desktop', () => {
    const desktop = service.getToastPosition('info', 'Synced', 1200);
    assert.equal(desktop.position, 'bottom-right');
    assert.equal(desktop.fullWidthBanner, false);
  });
});
