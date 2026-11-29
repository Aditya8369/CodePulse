import test from 'node:test';
import assert from 'node:assert/strict';
import { InternationalPhoneFormatterService } from './international-phone-formatter.service.ts';

test('InternationalPhoneFormatterService [L2-FORMS-FEEDBACK-055]', async (t) => {
  const service = new InternationalPhoneFormatterService();

  await t.test('formats 10-digit number with country code into human-readable string', () => {
    const res = service.formatPhoneNumber('+1', '4155552671');
    assert.equal(res.isValid, true);
    assert.equal(res.formatted, '+1 (415) 555-2671');
    assert.equal(res.e164, '+14155552671');

    const short = service.formatPhoneNumber('+1', '123');
    assert.equal(short.isValid, false);
  });
});
