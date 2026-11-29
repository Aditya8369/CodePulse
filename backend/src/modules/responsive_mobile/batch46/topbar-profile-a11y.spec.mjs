import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarProfileA11yService } from './topbar-profile-a11y.service.ts';

test('TopbarProfileA11yService [L2-RESPONSIVE-MOBILE-036]', async (t) => {
  const service = new TopbarProfileA11yService();

  await t.test('provides accessible menu attributes and mobile focus trap', () => {
    const mobileOpen = service.getProfileMenuA11yProps(true, 375);
    assert.equal(mobileOpen.role, 'menu');
    assert.equal(mobileOpen.ariaExpanded, true);
    assert.equal(mobileOpen.ariaHasPopup, 'menu');
    assert.equal(mobileOpen.trapFocus, true);

    const desktopOpen = service.getProfileMenuA11yProps(true, 1024);
    assert.equal(desktopOpen.trapFocus, false);
  });
});
