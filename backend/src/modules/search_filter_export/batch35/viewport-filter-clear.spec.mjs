import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportFilterClearService } from './viewport-filter-clear.service.ts';

test('ViewportFilterClearService [L2-SEARCH-FILTER-EXPORT-020]', async (t) => {
  const service = new ViewportFilterClearService();

  await t.test('adapts filter clear button to mobile touch standards (>= 48px height)', () => {
    const mobile = service.getResponsiveLayout(375, true);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.displayMode, 'sticky-bottom-bar');
    assert.ok(mobile.minTouchHeightPx >= 48);

    const desktop = service.getResponsiveLayout(1200, true);
    assert.equal(desktop.displayMode, 'inline-pill');
    assert.equal(desktop.minTouchHeightPx, 36);
  });

  await t.test('hides layout when no filters are active', () => {
    const hidden = service.getResponsiveLayout(375, false);
    assert.equal(hidden.displayMode, 'none');
  });
});
