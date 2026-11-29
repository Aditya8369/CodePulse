import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarScrollCoverageVerifierService } from './topbar-scroll-coverage-verifier.service.ts';

test('TopbarScrollCoverageVerifierService [L2-RESPONSIVE-MOBILE-050]', async (t) => {
  const service = new TopbarScrollCoverageVerifierService();

  await t.test('verifies scroll transitions across test points', () => {
    const res = service.verifyScrollTransitions([0, 10, 20, 30, 100]);
    assert.equal(res.passed, true);
    assert.equal(res.transitionPointsTested, 5);
  });
});
