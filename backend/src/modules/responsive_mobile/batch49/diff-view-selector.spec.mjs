import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DiffViewSelectorService } from './diff-view-selector.service.ts';

test('DiffViewSelectorService [L2-RESPONSIVE-MOBILE-005]', async (t) => {
  const service = new DiffViewSelectorService();

  await t.test('selects unified on mobile and split on desktop', () => {
    assert.equal(service.selectDiffView(true).activeView, 'unified');
    assert.equal(service.selectDiffView(false).activeView, 'split');
  });
});
