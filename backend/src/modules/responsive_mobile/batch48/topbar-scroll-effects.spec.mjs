import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TopbarScrollEffectsService } from './topbar-scroll-effects.service.ts';

test('TopbarScrollEffectsService [L2-RESPONSIVE-MOBILE-010]', async (t) => {
  const service = new TopbarScrollEffectsService();

  await t.test('applies blur and border when scrolled', () => {
    const res = service.getScrollEffectClasses(15);
    assert.equal(res.hasBlur, true);
    assert.ok(res.classes.includes('backdrop-blur-md'));
  });
});
