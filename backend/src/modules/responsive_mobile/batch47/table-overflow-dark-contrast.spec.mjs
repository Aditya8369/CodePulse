import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TableOverflowDarkContrastService } from './table-overflow-dark-contrast.service.ts';

test('TableOverflowDarkContrastService [L2-RESPONSIVE-MOBILE-022]', async (t) => {
  const service = new TableOverflowDarkContrastService();

  await t.test('provides high-visibility scrollbar tokens', () => {
    const res = service.getScrollThumbTokens(true);
    assert.equal(res.thumbColor, '#ffffff');
    assert.equal(res.trackColor, '#000000');
  });
});
