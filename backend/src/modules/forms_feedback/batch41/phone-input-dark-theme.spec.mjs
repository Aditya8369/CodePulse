import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PhoneInputDarkThemeService } from './phone-input-dark-theme.service.ts';

test('PhoneInputDarkThemeService [L2-FORMS-FEEDBACK-025]', async (t) => {
  const service = new PhoneInputDarkThemeService();

  await t.test('formats digits and computes dark theme classes', () => {
    const res = service.formatAndStyle('1234567890', 'US', true, false);
    assert.equal(res.isValid, true);
    assert.equal(res.formattedNumber, '+1 (123) 456-7890');
    assert.equal(res.borderClass, 'border-zinc-700');
  });

  await t.test('applies high-contrast borders and handles validation states', () => {
    const invalidHC = service.formatAndStyle('123', 'US', true, true);
    assert.equal(invalidHC.isValid, false);
    assert.equal(invalidHC.borderClass, 'border-red-400');
    assert.equal(invalidHC.focusClass, 'focus:ring-2 focus:ring-yellow-300');
  });
});
