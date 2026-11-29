import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PasswordRefineValidatorService } from './password-refine-validator.service.ts';

test('PasswordRefineValidatorService [L2-FORMS-FEEDBACK-007]', async (t) => {
  const service = new PasswordRefineValidatorService();

  await t.test('confirms matching passwords', () => {
    const match = service.validateMatch('SecureP@ss123', 'SecureP@ss123');
    assert.equal(match.matches, true);
    assert.equal(match.error, undefined);
  });

  await t.test('detects mismatching passwords', () => {
    const mismatch = service.validateMatch('SecureP@ss123', 'DifferentPassword');
    assert.equal(mismatch.matches, false);
    assert.equal(mismatch.error, 'Passwords do not match');
  });
});
