import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarProfileMenuPositionService } from './topbar-profile-menu-position.service.ts';

test('TopbarProfileMenuPositionService [L2-RESPONSIVE-MOBILE-056]', async (t) => {
  const service = new TopbarProfileMenuPositionService();

  await t.test('uses full-width menu with padding on mobile', () => {
    const mobile = service.calculateMenuPosition(375, 60);
    assert.equal(mobile.alignment, 'full-width');
    assert.ok(mobile.menuClass.includes('inset-x-2'));
  });

  await t.test('uses anchored right popup on desktop', () => {
    const desktop = service.calculateMenuPosition(1024, 64);
    assert.equal(desktop.alignment, 'right');
    assert.ok(desktop.menuClass.includes('w-56'));
  });
});
