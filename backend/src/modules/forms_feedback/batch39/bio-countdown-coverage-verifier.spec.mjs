import test from 'node:test';
import assert from 'node:assert/strict';
import { BioCountdownCoverageVerifierService } from './bio-countdown-coverage-verifier.service.ts';

test('BioCountdownCoverageVerifierService [L2-FORMS-FEEDBACK-046]', async (t) => {
  const verifier = new BioCountdownCoverageVerifierService();

  await t.test('verifies mathematical countdown accuracy', () => {
    const res = verifier.verifyCountdownMath(40, 100);
    assert.equal(res.calculatedRemaining, 60);
    assert.equal(res.isAccurate, true);
  });
});
