import test from 'node:test';
import assert from 'node:assert/strict';
import { ComplexityMeterCoverageVerifierService } from './complexity-meter-coverage-verifier.service.ts';

test('ComplexityMeterCoverageVerifierService [L2-FORMS-FEEDBACK-041]', async (t) => {
  const verifier = new ComplexityMeterCoverageVerifierService();

  await t.test('asserts complexity scores are strictly bounded within 0-4', () => {
    assert.equal(verifier.verifyScoreRange(0), true);
    assert.equal(verifier.verifyScoreRange(4), true);
    assert.equal(verifier.verifyScoreRange(5), false);
    assert.equal(verifier.verifyScoreRange(-1), false);
  });
});
