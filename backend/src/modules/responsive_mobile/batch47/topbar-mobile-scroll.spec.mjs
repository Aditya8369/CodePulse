import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarMobileScrollService } from './topbar-mobile-scroll.service.ts';

test('TopbarMobileScrollService [L2-RESPONSIVE-MOBILE-020]', async (t) => {
  const service = new TopbarMobileScrollService();

  await t.test('calculates mobile header height and shadow during scroll', () => {
    const res = service.getMobileScrollLayout(50, 375);
    assert.equal(res.isMobile, true);
    assert.equal(res.headerHeightPx, 56);
    assert.ok(res.shadowClass.includes('backdrop-blur-md'));
  });
});
