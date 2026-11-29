import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarA11yStandardsService } from './topbar-a11y-standards.service.ts';

test('TopbarA11yStandardsService [L2-RESPONSIVE-MOBILE-040]', async (t) => {
  const service = new TopbarA11yStandardsService();

  await t.test('verifies WCAG 2.1 AA contrast and landmark roles', () => {
    const res = service.checkA11yCompliance(7.2);
    assert.equal(res.isA11yCompliant, true);
    assert.equal(res.role, 'banner');
  });
});
