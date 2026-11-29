import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiKeyDurationPresetService } from './api-key-duration-preset.service.ts';

test('ApiKeyDurationPresetService [L2-FORMS-FEEDBACK-008]', async (t) => {
  const service = new ApiKeyDurationPresetService();
  const base = new Date('2026-06-01T12:00:00.000Z');

  await t.test('calculates correct expiration timestamps for all presets', () => {
    const res30 = service.resolveDuration('30d', base);
    assert.equal(res30.expiresAt, '2026-07-01T12:00:00.000Z');
    assert.equal(res30.validForDays, 30);

    const never = service.resolveDuration('Never', base);
    assert.equal(never.expiresAt, null);
    assert.equal(never.validForDays, null);
  });
});
