import test from 'node:test';
import assert from 'node:assert/strict';
import { PasswordConfirmationRefineService } from './password-confirmation-refine.service.ts';

test('PasswordConfirmationRefineService [L2-FORMS-FEEDBACK-057]', async (t) => {
  const service = new PasswordConfirmationRefineService();

  await t.test('validates matching passwords and enforces minimum length', () => {
    assert.equal(service.validatePasswords('Secret123!', 'Secret123!').isValid, true);
    assert.equal(service.validatePasswords('Secret123!', 'Mismatch999!').isValid, false);
    assert.equal(service.validatePasswords('short', 'short').isValid, false);
    assert.equal(service.validatePasswords('', '').isValid, false);
  });
});
