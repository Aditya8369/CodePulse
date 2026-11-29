import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TableOverflowMobileWrapperService } from './table-overflow-mobile-wrapper.service.ts';

test('TableOverflowMobileWrapperService [L2-RESPONSIVE-MOBILE-012]', async (t) => {
  const service = new TableOverflowMobileWrapperService();

  await t.test('provides touch-pan-x on mobile viewports', () => {
    const res = service.getScrollContainerClasses(400);
    assert.equal(res.hasTouchPan, true);
    assert.ok(res.classes.includes('touch-pan-x'));
  });
});
