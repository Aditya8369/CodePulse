import test from 'node:test';
import assert from 'node:assert/strict';
import { PhoneInputA11yService } from './phone-input-a11y.service.ts';

test('PhoneInputA11yService [L2-FORMS-FEEDBACK-035]', async (t) => {
  const service = new PhoneInputA11yService();

  await t.test('provides accessible telephone attributes and dynamic aria-invalid', () => {
    const invalid = service.getInputAriaAttributes(false, true);
    assert.equal(invalid['type'], 'tel');
    assert.equal(invalid['autoComplete'], 'tel');
    assert.equal(invalid['aria-invalid'], true);

    const valid = service.getInputAriaAttributes(true, true);
    assert.equal(valid['aria-invalid'], false);
  });
});
