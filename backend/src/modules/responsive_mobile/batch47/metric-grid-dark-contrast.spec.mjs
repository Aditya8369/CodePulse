import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MetricGridDarkContrastService } from './metric-grid-dark-contrast.service.ts';

test('MetricGridDarkContrastService [L2-RESPONSIVE-MOBILE-023]', async (t) => {
  const service = new MetricGridDarkContrastService();

  await t.test('provides high-contrast card styling tokens', () => {
    const res = service.getCardThemeTokens(true);
    assert.equal(res.cardBorder, '2px solid #ffffff');
    assert.equal(res.cardBg, '#000000');
  });
});
