import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DrawerRouteCloseMobileService } from './drawer-route-close-mobile.service.ts';

test('DrawerRouteCloseMobileService [L2-RESPONSIVE-MOBILE-011]', async (t) => {
  const service = new DrawerRouteCloseMobileService();

  await t.test('triggers drawer close on path change', () => {
    const res = service.shouldCloseDrawer(true, '/challenges', '/leaderboard');
    assert.equal(res.shouldClose, true);
  });
});
