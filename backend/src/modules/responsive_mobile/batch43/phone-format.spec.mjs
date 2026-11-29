import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PhoneFormatService } from './phone-format.service.ts';

test('PhoneFormatService [L2-FORMS-FEEDBACK-005]', async (t) => {
  const service = new PhoneFormatService();

  await t.test('formats 10-digit US phone numbers', () => {
    const res = service.formatNumber('5551234567', 'US');
    assert.equal(res.isValid, true);
    assert.equal(res.formattedNumber, '(555) 123-4567');
  });

  await t.test('marks incomplete numbers invalid', () => {
    const res = service.formatNumber('555', 'US');
    assert.equal(res.isValid, false);
    assert.equal(res.formattedNumber, '555');
  });
});
