import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MobileSubmitFabService } from './mobile-submit-fab.service.ts';

test('MobileSubmitFabService [L2-RESPONSIVE-MOBILE-059]', async (t) => {
  const service = new MobileSubmitFabService();

  await t.test('converts to FAB on mobile and adjusts for bottom nav', () => {
    const mobileNoNav = service.resolveFabPosition(375, false);
    assert.equal(mobileNoNav.presentation, 'floating-action-button');
    assert.ok(mobileNoNav.cssClasses.includes('bottom-6'));

    const mobileWithNav = service.resolveFabPosition(375, true);
    assert.ok(mobileWithNav.cssClasses.includes('bottom-20'));
  });

  await t.test('uses standard inline button on desktop', () => {
    const desktop = service.resolveFabPosition(1024);
    assert.equal(desktop.presentation, 'inline-button');
  });
});
