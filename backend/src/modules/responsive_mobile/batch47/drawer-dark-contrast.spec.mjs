import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DrawerDarkContrastService } from './drawer-dark-contrast.service.ts';

test('DrawerDarkContrastService [L2-RESPONSIVE-MOBILE-021]', async (t) => {
  const service = new DrawerDarkContrastService();

  await t.test('supplies high-contrast backdrop and drawer styling', () => {
    const res = service.getDrawerBackdropTokens(true);
    assert.equal(res.drawerBorder, '2px solid #ffffff');
    assert.equal(res.drawerBg, '#000000');
  });
});
