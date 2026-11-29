import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ToastNotificationService } from './toast-notification.service.ts';

test('ToastNotificationService [L2-FORMS-FEEDBACK-004]', async (t) => {
  const service = new ToastNotificationService();

  await t.test('creates toast with correct duration', () => {
    const success = service.createToast('success', 'Profile updated');
    assert.equal(success.type, 'success');
    assert.equal(success.autoCloseMs, 3000);

    const error = service.createToast('error', 'Network failure');
    assert.equal(error.autoCloseMs, 5000);
  });
});
