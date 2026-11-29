import test from 'node:test';
import assert from 'node:assert/strict';
import { ViewportSearchDebounceService } from './viewport-search-debounce.service.ts';

test('ViewportSearchDebounceService [L2-SEARCH-FILTER-EXPORT-011]', async (t) => {
  const service = new ViewportSearchDebounceService();

  await t.test('tunes debounce delay dynamically for virtual keyboard typing', () => {
    assert.equal(service.calculateViewportDebounceDelay(375, true), 450);
    assert.equal(service.calculateViewportDebounceDelay(375, false), 350);
    assert.equal(service.calculateViewportDebounceDelay(1024, false), 300);
  });
});
