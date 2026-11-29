import test from 'node:test';
import assert from 'node:assert/strict';
import { DashboardStaggerAnimationService } from './dashboard-stagger-animation.service.ts';

test('DashboardStaggerAnimationService [L2-MODAL-A11Y-MOTION-004]', async (t) => {
  const service = new DashboardStaggerAnimationService();

  await t.test('calculates staggered delay with maximum threshold cap', () => {
    assert.equal(service.calculateCardDelay(0), 0);
    assert.equal(service.calculateCardDelay(2, 75, 600), 150);
    assert.equal(service.calculateCardDelay(10, 75, 500), 500);
    assert.equal(service.calculateCardDelay(-1), 0);
  });

  await t.test('generates motion variants structure', () => {
    const variants = service.getCardMotionVariants(3);
    assert.equal(variants.initial.opacity, 0);
    assert.equal(variants.animate.opacity, 1);
    assert.equal(variants.animate.transition.delay, 0.225);
  });
});
