import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportPillFilterService } from './viewport-pill-filter.service.ts';

test('ViewportPillFilterService [L2-SEARCH-FILTER-EXPORT-014]', async (t) => {
  const service = new ViewportPillFilterService();

  await t.test('enables horizontal scroll container for mobile pill filters', () => {
    const mobile = service.getPillContainerLayout(375, 8);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.scrollDirection, 'horizontal');
    assert.equal(mobile.showHorizontalOverflowFaders, true);
    assert.ok(mobile.pillMinHeightPx >= 44);

    const desktop = service.getPillContainerLayout(1024, 8);
    assert.equal(desktop.scrollDirection, 'wrap');
    assert.equal(desktop.showHorizontalOverflowFaders, false);
  });
});
