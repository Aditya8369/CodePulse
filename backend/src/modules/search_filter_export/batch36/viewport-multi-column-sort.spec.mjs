import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportMultiColumnSortService } from './viewport-multi-column-sort.service.ts';

test('ViewportMultiColumnSortService [L2-SEARCH-FILTER-EXPORT-012]', async (t) => {
  const service = new ViewportMultiColumnSortService();

  await t.test('offers sort bottom sheet on mobile to replace dense table headers', () => {
    const mobile = service.getSortingInteractionModel(400);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.interactionMode, 'sort-bottom-sheet');
    assert.equal(mobile.maxSortDimensionsMobile, 2);

    const desktop = service.getSortingInteractionModel(1024);
    assert.equal(desktop.isMobile, false);
    assert.equal(desktop.interactionMode, 'inline-header-clicks');
  });
});
