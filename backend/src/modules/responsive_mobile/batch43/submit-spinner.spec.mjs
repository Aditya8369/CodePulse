import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitSpinnerService } from './submit-spinner.service.ts';

test('SubmitSpinnerService [L2-FORMS-FEEDBACK-003]', async (t) => {
  const service = new SubmitSpinnerService();

  await t.test('returns idle state when not submitting', () => {
    const idle = service.getSubmitState(false);
    assert.equal(idle.isDisabled, false);
    assert.equal(idle.showSpinner, false);
    assert.equal(idle.buttonLabel, 'Save Changes');
  });

  await t.test('disables and switches label during submit', () => {
    const active = service.getSubmitState(true);
    assert.equal(active.isDisabled, true);
    assert.equal(active.showSpinner, true);
    assert.equal(active.buttonLabel, 'Saving...');
  });
});
