import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiKeyExpirationCalculatorService } from './api-key-expiration-calculator.service.ts';

test('ApiKeyExpirationCalculatorService [L2-FORMS-FEEDBACK-058]', async (t) => {
  const service = new ApiKeyExpirationCalculatorService();
  const base = new Date('2026-01-01T00:00:00Z');

  await t.test('calculates correct expiration timestamp for preset durations', () => {
    const exp30 = service.calculateExpirationDate('30d', base);
    assert.equal(exp30?.toISOString().split('T')[0], '2026-01-31');

    const exp1y = service.calculateExpirationDate('1y', base);
    assert.equal(exp1y?.toISOString().split('T')[0], '2027-01-01');

    const never = service.calculateExpirationDate('never', base);
    assert.equal(never, null);
  });
});
