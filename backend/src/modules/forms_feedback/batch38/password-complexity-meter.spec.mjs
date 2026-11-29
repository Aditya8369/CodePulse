import test from 'node:test';
import assert from 'node:assert/strict';
import { PasswordComplexityMeterService } from './password-complexity-meter.service.ts';

test('PasswordComplexityMeterService [L2-FORMS-FEEDBACK-051]', async (t) => {
  const service = new PasswordComplexityMeterService();

  await t.test('evaluates password strength dynamically', () => {
    const weak = service.calculateScore('pass');
    assert.equal(weak.label, 'Weak');

    const fair = service.calculateScore('password123');
    assert.equal(fair.label, 'Fair');

    const strong = service.calculateScore('SuperSecurePassword2026!');
    assert.equal(strong.label, 'Strong');
    assert.equal(strong.score, 4);
  });
});
