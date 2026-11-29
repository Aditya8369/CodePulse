import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarDarkContrastService } from './topbar-dark-contrast.service.ts';

test('TopbarDarkContrastService [L2-RESPONSIVE-MOBILE-030]', async (t) => {
  const service = new TopbarDarkContrastService();

  await t.test('provides high-contrast white border on scroll', () => {
    const res = service.getDarkContrastStyle(50, true);
    assert.equal(res.backgroundColor, '#000000');
    assert.equal(res.borderColor, '#ffffff');
    assert.equal(res.contrastRatio, 21.0);
  });
});
