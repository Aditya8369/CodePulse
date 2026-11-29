import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BountyTagWrapCoverageVerifierService } from './bounty-tag-wrap-coverage-verifier.service.ts';

test('BountyTagWrapCoverageVerifierService [L2-RESPONSIVE-MOBILE-044]', async (t) => {
  const service = new BountyTagWrapCoverageVerifierService();

  await t.test('verifies tag overflow evaluation', () => {
    const res = service.verifyTagOverflow([['React', 'Next.js'], ['Docker', 'K8s', 'AWS']]);
    assert.equal(res.verified, true);
    assert.equal(res.totalTagsEvaluated, 5);
  });
});
