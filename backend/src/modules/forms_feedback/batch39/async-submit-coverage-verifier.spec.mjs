import test from 'node:test';
import assert from 'node:assert/strict';
import { AsyncSubmitCoverageVerifierService } from './async-submit-coverage-verifier.service.ts';

test('AsyncSubmitCoverageVerifierService [L2-FORMS-FEEDBACK-043]', async (t) => {
  const verifier = new AsyncSubmitCoverageVerifierService();

  await t.test('asserts consistency between submission and button lock states', () => {
    assert.equal(verifier.verifyDisabledStateConsistency(true, true, true), true);
    assert.equal(verifier.verifyDisabledStateConsistency(false, false, false), true);
    assert.equal(verifier.verifyDisabledStateConsistency(true, false, true), false);
  });
});
