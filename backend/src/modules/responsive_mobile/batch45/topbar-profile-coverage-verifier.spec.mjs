import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarProfileCoverageVerifierService } from './topbar-profile-coverage-verifier.service.ts';

test('TopbarProfileCoverageVerifierService [L2-RESPONSIVE-MOBILE-046]', async (t) => {
  const service = new TopbarProfileCoverageVerifierService();

  await t.test('verifies viewport offsets coverage', () => {
    const res = service.verifyOffsets([320, 375, 414, 768, 1024]);
    assert.equal(res.passed, true);
    assert.equal(res.viewportsCovered, 5);
  });
});
