import { test } from 'node:test';
import assert from 'node:assert/strict';
import { StickyTopbarScrollEffectsService } from './sticky-topbar-scroll-effects.service.ts';

test('StickyTopbarScrollEffectsService [L2-RESPONSIVE-MOBILE-060]', async (t) => {
  const service = new StickyTopbarScrollEffectsService();

  await t.test('applies transparent border when at top', () => {
    const res = service.getTopbarStyle(0);
    assert.equal(res.isScrolled, false);
    assert.ok(res.headerClasses.includes('border-transparent'));
  });

  await t.test('applies backdrop-blur-md and subtle border on scroll', () => {
    const scrolled = service.getTopbarStyle(50);
    assert.equal(scrolled.isScrolled, true);
    assert.ok(scrolled.headerClasses.includes('backdrop-blur-md'));
    assert.ok(scrolled.headerClasses.includes('border-border/40'));
  });
});
