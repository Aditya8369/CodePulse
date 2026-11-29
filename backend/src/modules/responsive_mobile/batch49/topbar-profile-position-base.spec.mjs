import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarProfilePositionBaseService } from './topbar-profile-position-base.service.ts';

test('TopbarProfilePositionBaseService [L2-RESPONSIVE-MOBILE-006]', async (t) => {
  const service = new TopbarProfilePositionBaseService();

  await t.test('resolves position for mobile vs desktop', () => {
    const mobile = service.resolveHeaderPosition(true);
    assert.ok(mobile.classes.includes('inset-x-2'));

    const desktop = service.resolveHeaderPosition(false);
    assert.ok(desktop.classes.includes('right-0'));
  });
});
