import test from 'node:test';
import assert from 'node:assert/strict';
import { PhoneFormatCoverageVerifierService } from './phone-format-coverage-verifier.service.ts';

test('PhoneFormatCoverageVerifierService [L2-FORMS-FEEDBACK-045]', async (t) => {
  const verifier = new PhoneFormatCoverageVerifierService();

  await t.test('verifies phone format regex integrity', () => {
    assert.equal(verifier.verifyFormatIntegrity('+1 (415) 555-2671'), true);
    assert.equal(verifier.verifyFormatIntegrity('415-555-2671'), false);
  });
});
