import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ResponsiveDiffModeService } from './responsive-diff-mode.service.ts';

test('ResponsiveDiffModeService [L2-RESPONSIVE-MOBILE-055]', async (t) => {
  const service = new ResponsiveDiffModeService();

  await t.test('overrides split to unified diff on narrow screens', () => {
    const res = service.resolveDiffMode('split', 768);
    assert.equal(res.activeMode, 'unified');
    assert.equal(res.wasOverridden, true);
  });

  await t.test('preserves split diff on wide screens', () => {
    const res = service.resolveDiffMode('split', 1280);
    assert.equal(res.activeMode, 'split');
    assert.equal(res.wasOverridden, false);
  });
});
