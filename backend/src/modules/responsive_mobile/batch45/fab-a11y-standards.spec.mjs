import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FabA11yStandardsService } from './fab-a11y-standards.service.ts';

test('FabA11yStandardsService [L2-RESPONSIVE-MOBILE-039]', async (t) => {
  const service = new FabA11yStandardsService();

  await t.test('verifies WCAG 2.1 AA target size and labels for mobile FAB', () => {
    const res = service.checkFabA11y(56, 'Create New Bounty');
    assert.equal(res.isTargetSufficient, true);
    assert.equal(res.hasLabel, true);
    assert.equal(res.role, 'button');
  });
});
