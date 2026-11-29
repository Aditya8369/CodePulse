import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TableOverflowA11yService } from './table-overflow-a11y.service.ts';

test('TableOverflowA11yService [L2-RESPONSIVE-MOBILE-032]', async (t) => {
  const service = new TableOverflowA11yService();

  await t.test('provides keyboard accessible tabindex and region role', () => {
    const res = service.getScrollContainerA11yProps();
    assert.equal(res.role, 'region');
    assert.equal(res.tabIndex, 0);
    assert.equal(res.keyboardScrollable, true);
  });
});
