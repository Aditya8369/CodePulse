import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportLeaderboardExportService } from './viewport-leaderboard-export.service.ts';

test('ViewportLeaderboardExportService [L2-SEARCH-FILTER-EXPORT-013]', async (t) => {
  const service = new ViewportLeaderboardExportService();

  await t.test('adapts CSV export trigger for mobile and desktop screens', () => {
    const mobile = service.getExportTriggerConfig(360);
    assert.equal(mobile.isMobile, true);
    assert.equal(mobile.buttonStyle, 'icon-only-fab');
    assert.equal(mobile.feedbackToastPosition, 'top-center');

    const desktop = service.getExportTriggerConfig(1280);
    assert.equal(desktop.buttonStyle, 'full-button');
    assert.equal(desktop.tooltipEnabled, true);
  });
});
