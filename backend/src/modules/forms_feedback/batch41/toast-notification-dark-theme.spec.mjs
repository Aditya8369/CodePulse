import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ToastNotificationDarkThemeService } from './toast-notification-dark-theme.service.ts';

test('ToastNotificationDarkThemeService [L2-FORMS-FEEDBACK-024]', async (t) => {
  const service = new ToastNotificationDarkThemeService();

  await t.test('creates dark theme toast notifications with correct styling', () => {
    const toast = service.dispatchToast('success', 'Profile updated', true, false);
    assert.equal(toast.type, 'success');
    assert.equal(toast.backgroundColor, '#18181b');
    assert.equal(toast.borderColor, '#10b981');
    assert.equal(toast.durationMs, 3000);
  });

  await t.test('maximizes contrast in high-contrast dark theme mode', () => {
    const toast = service.dispatchToast('error', 'Update failed', true, true);
    assert.equal(toast.backgroundColor, '#000000');
    assert.equal(toast.textColor, '#ffffff');
    assert.equal(toast.borderColor, '#ff4d4f');
    assert.equal(toast.contrastRatio, 21.0);
    assert.equal(toast.durationMs, 5000);
  });
});
