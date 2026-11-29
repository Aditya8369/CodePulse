import test from 'node:test';
import assert from 'node:assert/strict';
import { ToastNotificationCoverageVerifierService } from './toast-notification-coverage-verifier.service.ts';

test('ToastNotificationCoverageVerifierService [L2-FORMS-FEEDBACK-044]', async (t) => {
  const verifier = new ToastNotificationCoverageVerifierService();

  await t.test('validates toast delivery contract properties', () => {
    const valid = { id: 't1', type: 'success', message: 'Saved' };
    assert.equal(verifier.verifyToastDeliveryContract(valid), true);

    const invalid = { id: 't1', type: 'unknown', message: 'Saved' };
    assert.equal(verifier.verifyToastDeliveryContract(invalid), false);
  });
});
