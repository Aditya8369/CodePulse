import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MetricGridCollapseService } from './metric-grid-collapse.service.ts';

test('MetricGridCollapseService [L2-RESPONSIVE-MOBILE-003]', async (t) => {
  const service = new MetricGridCollapseService();

  await t.test('provides responsive grid collapse classes', () => {
    const res = service.getResponsiveClasses();
    assert.ok(res.gridClass.includes('grid-cols-1'));
    assert.ok(res.gridClass.includes('sm:grid-cols-2'));
    assert.ok(res.gridClass.includes('lg:grid-cols-4'));
  });
});
