import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PasswordRefineMobileService } from './password-refine-mobile.service.ts';

test('PasswordRefineMobileService [L2-FORMS-FEEDBACK-017]', async (t) => {
  const service = new PasswordRefineMobileService();

  await t.test('validates equality and returns mobile-optimized error styling', () => {
    const match = service.validatePasswords('Secret123!', 'Secret123!', 375);
    assert.equal(match.matches, true);
    assert.equal(match.errorMessage, undefined);

    const mismatch = service.validatePasswords('Secret123!', 'Mismatch!', 375);
    assert.equal(mismatch.matches, false);
    assert.equal(mismatch.errorMessage, 'Passwords do not match');
    assert.ok(mismatch.errorBadgeClass.includes('rounded block'));
  });
});
