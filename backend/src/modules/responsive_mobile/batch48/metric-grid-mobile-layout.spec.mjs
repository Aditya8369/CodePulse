import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MetricGridMobileLayoutService } from './metric-grid-mobile-layout.service.ts';

test('MetricGridMobileLayoutService [L2-RESPONSIVE-MOBILE-013]', async (t) => {
  const service = new MetricGridMobileLayoutService();

  await t.test('collapses from 4 to 2 to 1 column based on viewport', () => {
    assert.equal(service.getColumnCount(375).columns, 1);
    assert.equal(service.getColumnCount(768).columns, 2);
    assert.equal(service.getColumnCount(1200).columns, 4);
  });
});
