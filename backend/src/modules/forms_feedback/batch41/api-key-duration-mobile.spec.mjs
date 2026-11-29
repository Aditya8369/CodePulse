import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiKeyDurationMobileService } from './api-key-duration-mobile.service.ts';

test('ApiKeyDurationMobileService [L2-FORMS-FEEDBACK-018]', async (t) => {
  const service = new ApiKeyDurationMobileService();
  const base = new Date('2026-01-01T00:00:00.000Z');

  await t.test('computes expiration dates properly', () => {
    const res30d = service.calculateExpiration('30d', 375, base);
    assert.equal(res30d.expiresAt, '2026-01-31T00:00:00.000Z');
    assert.equal(res30d.isFullWidthTouchTarget, true);

    const never = service.calculateExpiration('Never', 375, base);
    assert.equal(never.expiresAt, null);
  });

  await t.test('adapts touch target styles based on viewport', () => {
    const desktop = service.calculateExpiration('90d', 1024, base);
    assert.equal(desktop.isFullWidthTouchTarget, false);
  });
});
