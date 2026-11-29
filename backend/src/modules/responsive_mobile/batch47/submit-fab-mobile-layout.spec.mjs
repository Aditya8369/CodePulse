import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitFabMobileLayoutService } from './submit-fab-mobile-layout.service.ts';

test('SubmitFabMobileLayoutService [L2-RESPONSIVE-MOBILE-019]', async (t) => {
  const service = new SubmitFabMobileLayoutService();

  await t.test('positions as fixed FAB on mobile', () => {
    const res = service.getFabResponsivePlacement(375);
    assert.equal(res.isFab, true);
    assert.ok(res.placementClass.includes('fixed bottom-6'));
  });

  await t.test('positions inline on desktop', () => {
    const desk = service.getFabResponsivePlacement(1024);
    assert.equal(desk.isFab, false);
  });
});
