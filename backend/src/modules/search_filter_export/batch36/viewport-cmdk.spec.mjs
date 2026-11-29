import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportCmdkService } from './viewport-cmdk.service.ts';

test('ViewportCmdkService [L2-SEARCH-FILTER-EXPORT-015]', async (t) => {
  const service = new ViewportCmdkService();

  await t.test('provides full-screen mobile dimensions for command palette', () => {
    const mobile = service.getPaletteViewportDimensions(390);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.modalWidth, '100vw');
    assert.equal(mobile.modalHeight, '100vh');

    const desktop = service.getPaletteViewportDimensions(1024);
    assert.equal(desktop.isMobile, false);
    assert.equal(desktop.modalWidth, '640px');
  });
});
