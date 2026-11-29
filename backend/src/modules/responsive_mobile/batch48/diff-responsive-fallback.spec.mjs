import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DiffResponsiveFallbackService } from './diff-responsive-fallback.service.ts';

test('DiffResponsiveFallbackService [L2-RESPONSIVE-MOBILE-015]', async (t) => {
  const service = new DiffResponsiveFallbackService();

  await t.test('forces unified on tablet and mobile viewports', () => {
    const tablet = service.getEffectiveDiffMode('split', 768);
    assert.equal(tablet.mode, 'unified');
    assert.equal(tablet.isFallback, true);

    const desktop = service.getEffectiveDiffMode('split', 1280);
    assert.equal(desktop.mode, 'split');
    assert.equal(desktop.isFallback, false);
  });
});
