import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportUrlStateSynchronizerService } from './viewport-url-state-synchronizer.service.ts';

test('ViewportUrlStateSynchronizerService [L2-SEARCH-FILTER-EXPORT-017]', async (t) => {
  const service = new ViewportUrlStateSynchronizerService();

  await t.test('applies appropriate debounce delay based on device viewport', () => {
    assert.equal(service.debounceUrlUpdate(() => {}, true).delayMs, 400);
    assert.equal(service.debounceUrlUpdate(() => {}, false).delayMs, 250);
  });

  await t.test('intercepts history navigation when mobile bottom sheet is active', () => {
    assert.equal(service.shouldPreserveHistoryOnBack(true), true);
    assert.equal(service.shouldPreserveHistoryOnBack(false), false);
  });
});
