import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PasswordComplexityMeterService } from './password-complexity-meter.service.ts';

test('PasswordComplexityMeterService [L2-FORMS-FEEDBACK-001]', async (t) => {
  const service = new PasswordComplexityMeterService();

  await t.test('evaluates password complexity accurately', () => {
    const weak = service.evaluate('short');
    assert.equal(weak.score, 0);
    assert.equal(weak.label, 'Weak');

    const strong = service.evaluate('Abc12345!@#');
    assert.equal(strong.score, 4);
    assert.equal(strong.label, 'Very Strong');
    assert.equal(strong.hasMinLength, true);
    assert.equal(strong.hasMixedCase, true);
    assert.equal(strong.hasNumbers, true);
    assert.equal(strong.hasSymbols, true);
  });
});
