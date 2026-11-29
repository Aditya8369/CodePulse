import { test } from 'node:test';
import assert from 'node:assert/strict';
import { AutoCloseMobileDrawerService } from './auto-close-mobile-drawer.service.ts';

test('AutoCloseMobileDrawerService [L2-RESPONSIVE-MOBILE-051]', async (t) => {
  const service = new AutoCloseMobileDrawerService();

  await t.test('closes drawer on route navigation', () => {
    const nav = service.handleRouteChange('/bounties', '/dashboard', true);
    assert.equal(nav.isOpen, false);
    assert.equal(nav.didAutoClose, true);
  });

  await t.test('retains state if route did not change', () => {
    const same = service.handleRouteChange('/bounties', '/bounties', true);
    assert.equal(same.isOpen, true);
    assert.equal(same.didAutoClose, false);
  });
});
