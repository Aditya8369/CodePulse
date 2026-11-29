import test from 'node:test';
import assert from 'node:assert/strict';
import { AsyncFormSubmitButtonService } from './async-form-submit-button.service.ts';

test('AsyncFormSubmitButtonService [L2-FORMS-FEEDBACK-053]', async (t) => {
  const service = new AsyncFormSubmitButtonService();

  await t.test('switches button to disabled and shows spinner during submission', () => {
    const idle = service.getButtonState(false, 'Submit');
    assert.equal(idle.disabled, false);
    assert.equal(idle.showSpinner, false);
    assert.equal(idle.label, 'Submit');

    const loading = service.getButtonState(true, 'Submit', 'Processing...');
    assert.equal(loading.disabled, true);
    assert.equal(loading.showSpinner, true);
    assert.equal(loading.label, 'Processing...');
  });
});
