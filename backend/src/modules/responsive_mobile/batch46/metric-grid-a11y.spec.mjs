import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MetricGridA11yService } from './metric-grid-a11y.service.ts';

test('MetricGridA11yService [L2-RESPONSIVE-MOBILE-033]', async (t) => {
  const service = new MetricGridA11yService();

  await t.test('generates accessible group aria labels for screen readers', () => {
    const card = service.getMetricCardA11y('Active Bounties', '42', '+12% this week');
    assert.equal(card.role, 'group');
    assert.equal(card.ariaLabel, 'Active Bounties: 42, trend: +12% this week');
  });
});
