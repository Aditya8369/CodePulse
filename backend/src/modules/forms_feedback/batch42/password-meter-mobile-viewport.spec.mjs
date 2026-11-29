import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PasswordMeterMobileViewportService } from './password-meter-mobile-viewport.service.ts';

test('PasswordMeterMobileViewportService [L2-FORMS-FEEDBACK-011]', async (t) => {
  const service = new PasswordMeterMobileViewportService();

  await t.test('scores password and adapts bar dimensions for touch devices', () => {
    const mobile = service.getMobileMeterLayout('StrongP@ss1', 375);
    assert.equal(mobile.score, 4);
    assert.equal(mobile.level, 'Excellent');
    assert.equal(mobile.barHeightPx, 6);
    assert.equal(mobile.segmentLayout, 'horizontal-bars');
  });
});
