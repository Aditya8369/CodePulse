import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BountyTagsDarkContrastService } from './bounty-tags-dark-contrast.service.ts';

test('BountyTagsDarkContrastService [L2-RESPONSIVE-MOBILE-024]', async (t) => {
  const service = new BountyTagsDarkContrastService();

  await t.test('applies high-contrast dark theme pill tokens', () => {
    const hc = service.getTagPillStyles(true);
    assert.equal(hc.border, '1px solid #ffffff');
    assert.equal(hc.textColor, '#ffffff');
  });
});
