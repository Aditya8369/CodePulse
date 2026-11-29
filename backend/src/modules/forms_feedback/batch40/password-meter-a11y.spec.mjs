import test from 'node:test';
import assert from 'node:assert/strict';
import { PasswordMeterA11yService } from './password-meter-a11y.service.ts';

test('PasswordMeterA11yService [L2-FORMS-FEEDBACK-031]', async (t) => {
  const service = new PasswordMeterA11yService();

  await t.test('generates accessible progressbar attributes for password meter', () => {
    const attrs = service.getProgressBarAttributes(3, 'Good');
    assert.equal(attrs['role'], 'progressbar');
    assert.equal(attrs['aria-valuenow'], 3);
    assert.equal(attrs['aria-valuetext'], 'Password strength: Good');
  });
});
