import test from 'node:test';
import assert from 'node:assert/strict';
import { PasswordRefineA11yService } from './password-refine-a11y.service.ts';

test('PasswordRefineA11yService [L2-FORMS-FEEDBACK-037]', async (t) => {
  const service = new PasswordRefineA11yService();

  await t.test('generates assertive live region announcement for password mismatch', () => {
    const alert = service.getLiveErrorAnnouncement('Passwords do not match');
    assert.equal(alert['role'], 'alert');
    assert.equal(alert['aria-live'], 'assertive');
    assert.equal(alert.text, 'Passwords do not match');
  });
});
