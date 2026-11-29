import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarProfileDarkContrastService } from './topbar-profile-dark-contrast.service.ts';

test('TopbarProfileDarkContrastService [L2-RESPONSIVE-MOBILE-026]', async (t) => {
  const service = new TopbarProfileDarkContrastService();

  await t.test('delivers high-contrast border and background for dark mode', () => {
    const res = service.getDarkContrastMenuStyles(true);
    assert.equal(res.border, '2px solid #ffffff');
    assert.equal(res.background, '#000000');
    assert.equal(res.contrastRatio, 21.0);
  });
});
