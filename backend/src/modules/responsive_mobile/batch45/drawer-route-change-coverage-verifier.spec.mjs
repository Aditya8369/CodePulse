import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DrawerRouteChangeCoverageVerifierService } from './drawer-route-change-coverage-verifier.service.ts';

test('DrawerRouteChangeCoverageVerifierService [L2-RESPONSIVE-MOBILE-041]', async (t) => {
  const service = new DrawerRouteChangeCoverageVerifierService();

  await t.test('verifies drawer route transition handling', () => {
    const res = service.verifyDrawerTransitions(['/home', '/explore', '/bounties']);
    assert.equal(res.handledProperly, true);
  });
});
