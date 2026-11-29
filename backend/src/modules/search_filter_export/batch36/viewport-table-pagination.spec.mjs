import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportTablePaginationService } from './viewport-table-pagination.service.ts';

test('ViewportTablePaginationService [L2-SEARCH-FILTER-EXPORT-016]', async (t) => {
  const service = new ViewportTablePaginationService();

  await t.test('adapts pagination control layout for compact mobile viewports', () => {
    const mobile = service.getResponsivePaginationConfig(375, 100);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.visiblePageNumbers, 3);
    assert.equal(mobile.dropdownPlacement, 'bottom-sheet');
    assert.ok(mobile.touchTargetMinPx >= 48);

    const desktop = service.getResponsivePaginationConfig(1200, 100);
    assert.equal(desktop.isMobile, false);
    assert.equal(desktop.visiblePageNumbers, 7);
  });
});
