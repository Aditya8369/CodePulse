import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiKeyDurationA11yService } from './api-key-duration-a11y.service.ts';

test('ApiKeyDurationA11yService [L2-FORMS-FEEDBACK-038]', async (t) => {
  const service = new ApiKeyDurationA11yService();

  await t.test('generates accessible duration combobox attributes', () => {
    const attrs = service.getDropdownAriaAttributes(true, '90 days');
    assert.equal(attrs['role'], 'combobox');
    assert.equal(attrs['aria-expanded'], true);
    assert.ok(attrs['aria-label'].includes('Currently 90 days'));
  });
});
