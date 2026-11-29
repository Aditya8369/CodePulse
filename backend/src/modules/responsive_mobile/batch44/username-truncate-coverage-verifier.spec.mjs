import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UsernameTruncateCoverageVerifierService } from './username-truncate-coverage-verifier.service.ts';

test('UsernameTruncateCoverageVerifierService [L2-RESPONSIVE-MOBILE-048]', async (t) => {
  const service = new UsernameTruncateCoverageVerifierService();

  await t.test('verifies username array processing', () => {
    const res = service.verifyTruncationLimits(['user1', 'very-long-name-user', '']);
    assert.equal(res.allValid, true);
    assert.equal(res.processedCount, 3);
  });
});
