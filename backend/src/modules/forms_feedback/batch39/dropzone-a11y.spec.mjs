import test from 'node:test';
import assert from 'node:assert/strict';
import { DropzoneA11yService } from './dropzone-a11y.service.ts';

test('DropzoneA11yService [L2-FORMS-FEEDBACK-039]', async (t) => {
  const service = new DropzoneA11yService();

  await t.test('provides accessible dropzone roles and dropeffect attributes', () => {
    const attrs = service.getDropzoneAriaAttributes(false);
    assert.equal(attrs['role'], 'button');
    assert.equal(attrs['tabIndex'], 0);
    assert.equal(attrs['aria-dropeffect'], 'copy');
    assert.ok(attrs['aria-label'].includes('Drag and drop image'));
  });
});
