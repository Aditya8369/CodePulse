import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitFabCoverageVerifierService } from './submit-fab-coverage-verifier.service.ts';

test('SubmitFabCoverageVerifierService [L2-RESPONSIVE-MOBILE-049]', async (t) => {
  const service = new SubmitFabCoverageVerifierService();

  await t.test('verifies 48px touch requirements for FAB', () => {
    const res = service.verifyFabAccessibility(56, 'Create Bounty');
    assert.equal(res.hasMinimumTouchArea, true);
    assert.equal(res.hasAccessibleLabel, true);
  });
});
