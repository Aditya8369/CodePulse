import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DrawerA11yNavigationService } from './drawer-a11y-navigation.service.ts';

test('DrawerA11yNavigationService [L2-RESPONSIVE-MOBILE-031]', async (t) => {
  const service = new DrawerA11yNavigationService();

  await t.test('closes drawer and triggers focus return on route changes', () => {
    const res = service.handleNavChange('/home', '/explore', true);
    assert.equal(res.isOpen, false);
    assert.equal(res.returnFocusToTrigger, true);
    assert.equal(res.ariaHidden, true);
  });
});
