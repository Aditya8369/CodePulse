import test from 'node:test';
import assert from 'node:assert/strict';
import { DarkThemeUrlBadgeService } from './dark-theme-url-badge.service.ts';

test('DarkThemeUrlBadgeService [L2-SEARCH-FILTER-EXPORT-027]', async (t) => {
  const service = new DarkThemeUrlBadgeService();

  await t.test('generates high contrast badge styles when filters are applied', () => {
    const badge = service.getFilterBadgeStyles(true, true);
    assert.equal(badge.display, 'inline-flex');
    assert.equal(badge.border, '2px solid #facc15');

    const hidden = service.getFilterBadgeStyles(false, true);
    assert.equal(hidden.display, 'none');
  });
});
