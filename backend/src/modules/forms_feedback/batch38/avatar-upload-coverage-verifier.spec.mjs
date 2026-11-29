import test from 'node:test';
import assert from 'node:assert/strict';
import { AvatarUploadCoverageVerifierService } from './avatar-upload-coverage-verifier.service.ts';

test('AvatarUploadCoverageVerifierService [L2-FORMS-FEEDBACK-049]', async (t) => {
  const verifier = new AvatarUploadCoverageVerifierService();

  await t.test('verifies byte boundaries for file uploads', () => {
    const limit = 2 * 1024 * 1024;
    assert.equal(verifier.verifySizeBoundaries(1024, limit), true);
    assert.equal(verifier.verifySizeBoundaries(limit, limit), true);
    assert.equal(verifier.verifySizeBoundaries(limit + 1, limit), false);
    assert.equal(verifier.verifySizeBoundaries(0, limit), false);
  });
});
