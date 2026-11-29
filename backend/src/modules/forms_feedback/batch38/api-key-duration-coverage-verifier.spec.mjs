import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiKeyDurationCoverageVerifierService } from './api-key-duration-coverage-verifier.service.ts';

test('ApiKeyDurationCoverageVerifierService [L2-FORMS-FEEDBACK-048]', async (t) => {
  const verifier = new ApiKeyDurationCoverageVerifierService();
  const d1 = new Date('2026-01-01');
  const d2 = new Date('2026-01-31');

  await t.test('verifies calculated day spans', () => {
    assert.equal(verifier.verifyDurationDays(d1, d2, 30), true);
    assert.equal(verifier.verifyDurationDays(d1, null, null), true);
    assert.equal(verifier.verifyDurationDays(d1, d2, 45), false);
  });
});
