import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarProfileMobileOffsetService } from './topbar-profile-mobile-offset.service.ts';

test('TopbarProfileMobileOffsetService [L2-RESPONSIVE-MOBILE-016]', async (t) => {
  const service = new TopbarProfileMobileOffsetService();

  await t.test('calculates mobile offsets', () => {
    const res = service.calculateOffset(375);
    assert.equal(res.isFullWidthMobile, true);
    assert.equal(res.rightOffsetPx, 8);
    assert.equal(res.topOffsetPx, 60);
  });
});
