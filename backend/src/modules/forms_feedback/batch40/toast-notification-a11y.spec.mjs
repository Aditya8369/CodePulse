import test from 'node:test';
import assert from 'node:assert/strict';
import { ToastNotificationA11yService } from './toast-notification-a11y.service.ts';

test('ToastNotificationA11yService [L2-FORMS-FEEDBACK-034]', async (t) => {
  const service = new ToastNotificationA11yService();

  await t.test('uses assertive alert for errors and polite status for success', () => {
    const err = service.getToastAriaAttributes('error');
    assert.equal(err['role'], 'alert');
    assert.equal(err['aria-live'], 'assertive');

    const succ = service.getToastAriaAttributes('success');
    assert.equal(succ['role'], 'status');
    assert.equal(succ['aria-live'], 'polite');
  });
});
