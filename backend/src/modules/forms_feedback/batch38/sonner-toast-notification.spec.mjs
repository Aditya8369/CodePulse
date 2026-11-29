import test from 'node:test';
import assert from 'node:assert/strict';
import { SonnerToastNotificationService } from './sonner-toast-notification.service.ts';

test('SonnerToastNotificationService [L2-FORMS-FEEDBACK-054]', async (t) => {
  const service = new SonnerToastNotificationService();

  await t.test('creates structured toast payloads with IDs and durations', () => {
    const toast = service.createToast('success', 'Profile updated successfully');
    assert.equal(toast.type, 'success');
    assert.equal(toast.message, 'Profile updated successfully');
    assert.equal(toast.durationMs, 4000);
    assert.ok(toast.id.startsWith('toast-'));
  });
});
