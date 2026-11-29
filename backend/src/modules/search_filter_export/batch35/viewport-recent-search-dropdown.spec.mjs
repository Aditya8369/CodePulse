import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportRecentSearchDropdownService } from './viewport-recent-search-dropdown.service.ts';

test('ViewportRecentSearchDropdownService [L2-SEARCH-FILTER-EXPORT-019]', async (t) => {
  const service = new ViewportRecentSearchDropdownService();

  await t.test('provides full-width backdrop and >= 48px touch rows on mobile', () => {
    const mobile = service.getDropdownDimensions(390);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.renderBackdrop, true);
    assert.equal(mobile.itemHeightPx, 48);

    const desktop = service.getDropdownDimensions(1024);
    assert.equal(desktop.isMobile, false);
    assert.equal(desktop.renderBackdrop, false);
  });
});
