import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PasswordMeterDarkThemeService } from './password-meter-dark-theme.service.ts';

test('PasswordMeterDarkThemeService [L2-FORMS-FEEDBACK-021]', async (t) => {
  const service = new PasswordMeterDarkThemeService();

  await t.test('evaluates password strength accurately', () => {
    const weak = service.evaluateComplexity('abc', true, false);
    assert.equal(weak.score, 0);
    assert.equal(weak.level, 'Very Weak');

    const strong = service.evaluateComplexity('P@ssw0rd123!', true, false);
    assert.equal(strong.score, 4);
    assert.equal(strong.level, 'Very Strong');
  });

  await t.test('uses high-contrast tokens in high-contrast mode', () => {
    const strongHC = service.evaluateComplexity('P@ssw0rd123!', true, true);
    assert.equal(strongHC.meterBorder, '#ffffff');
    assert.equal(strongHC.meterColor, '#4ade80');
  });
});
