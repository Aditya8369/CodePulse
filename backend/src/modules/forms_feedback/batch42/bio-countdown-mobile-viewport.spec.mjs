import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BioCountdownMobileViewportService } from './bio-countdown-mobile-viewport.service.ts';

test('BioCountdownMobileViewportService [L2-FORMS-FEEDBACK-016]', async (t) => {
  const service = new BioCountdownMobileViewportService();

  await t.test('calculates countdown and compact mode on mobile', () => {
    const res = service.getCountdownLayout(100, 250, 375);
    assert.equal(res.remaining, 150);
    assert.equal(res.isCompactMode, true);
    assert.ok(res.counterClass.includes('bg-muted/40'));
  });

  await t.test('flags warning and over-limit appropriately', () => {
    const warn = service.getCountdownLayout(230, 250, 375);
    assert.equal(warn.isWarning, true);

    const over = service.getCountdownLayout(260, 250, 375);
    assert.equal(over.isOverLimit, true);
  });
});
