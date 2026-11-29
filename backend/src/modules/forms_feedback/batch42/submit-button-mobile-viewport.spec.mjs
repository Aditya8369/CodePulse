import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitButtonMobileViewportService } from './submit-button-mobile-viewport.service.ts';

test('SubmitButtonMobileViewportService [L2-FORMS-FEEDBACK-013]', async (t) => {
  const service = new SubmitButtonMobileViewportService();

  await t.test('enforces 48px touch target and full width on mobile', () => {
    const state = service.getMobileButtonState(false, 375);
    assert.equal(state.minHeightPx, 48);
    assert.ok(state.buttonClass.includes('w-full'));
    assert.equal(state.isDisabled, false);
  });

  await t.test('disables and shows spinner during submit', () => {
    const submitting = service.getMobileButtonState(true, 375);
    assert.equal(submitting.isDisabled, true);
    assert.equal(submitting.showSpinner, true);
  });
});
