import test from 'node:test';
import assert from 'node:assert/strict';
import { PasswordRefineCoverageVerifierService } from './password-refine-coverage-verifier.service.ts';

test('PasswordRefineCoverageVerifierService [L2-FORMS-FEEDBACK-047]', async (t) => {
  const verifier = new PasswordRefineCoverageVerifierService();

  await t.test('asserts strict password equality and minimum length', () => {
    assert.equal(verifier.verifyEqualityStrict('ValidPass123', 'ValidPass123'), true);
    assert.equal(verifier.verifyEqualityStrict('ValidPass123', 'DiffPass123'), false);
    assert.equal(verifier.verifyEqualityStrict('short', 'short'), false);
  });
});
