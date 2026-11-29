import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitButtonDarkThemeService } from './submit-button-dark-theme.service.ts';

test('SubmitButtonDarkThemeService [L2-FORMS-FEEDBACK-023]', async (t) => {
  const service = new SubmitButtonDarkThemeService();

  await t.test('returns active button styling when not submitting', () => {
    const state = service.getButtonState(false, true, false);
    assert.equal(state.isDisabled, false);
    assert.equal(state.showSpinner, false);
    assert.equal(state.cursor, 'cursor-pointer');
  });

  await t.test('disables and configures spinner in dark theme during submission', () => {
    const state = service.getButtonState(true, true, true);
    assert.equal(state.isDisabled, true);
    assert.equal(state.showSpinner, true);
    assert.equal(state.spinnerColor, '#ffffff');
    assert.equal(state.cursor, 'cursor-not-allowed');
  });
});
