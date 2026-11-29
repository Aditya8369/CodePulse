import test from 'node:test';
import assert from 'node:assert/strict';
import { DirtyFormCoverageVerifierService } from './dirty-form-coverage-verifier.service.ts';

test('DirtyFormCoverageVerifierService [L2-FORMS-FEEDBACK-050]', async (t) => {
  const verifier = new DirtyFormCoverageVerifierService();

  await t.test('verifies dirty field detection coverage', () => {
    const initial = { a: 1, b: 2, c: 3 };
    const modified = { a: 1, b: 99, c: 3 };
    assert.equal(verifier.verifyDirtyFieldDetection(initial, modified, ['b']), true);
    assert.equal(verifier.verifyDirtyFieldDetection(initial, modified, ['a']), false);
  });
});
