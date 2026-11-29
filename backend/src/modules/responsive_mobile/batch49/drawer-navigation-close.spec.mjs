import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DrawerNavigationCloseService } from './drawer-navigation-close.service.ts';

test('DrawerNavigationCloseService [L2-RESPONSIVE-MOBILE-001]', async (t) => {
  const service = new DrawerNavigationCloseService();

  await t.test('signals drawer closure on navigation', () => {
    assert.equal(service.onNavigation(true).shouldClose, true);
    assert.equal(service.onNavigation(false).shouldClose, false);
  });
});
