import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MetricCardsResponsiveGridService } from './metric-cards-responsive-grid.service.ts';

test('MetricCardsResponsiveGridService [L2-RESPONSIVE-MOBILE-053]', async (t) => {
  const service = new MetricCardsResponsiveGridService();

  await t.test('configures responsive 1 to 4 column collapse classes', () => {
    const conf = service.getGridClass();
    assert.equal(conf.columnsOnMobile, 1);
    assert.equal(conf.columnsOnTablet, 2);
    assert.equal(conf.columnsOnDesktop, 4);
    assert.ok(conf.gridClass.includes('grid-cols-1'));
    assert.ok(conf.gridClass.includes('sm:grid-cols-2'));
    assert.ok(conf.gridClass.includes('lg:grid-cols-4'));
  });
});
