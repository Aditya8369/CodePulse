import test from 'node:test';
import assert from 'node:assert/strict';
import { DirtyFormModalA11yService } from './dirty-form-modal-a11y.service.ts';

test('DirtyFormModalA11yService [L2-FORMS-FEEDBACK-040]', async (t) => {
  const service = new DirtyFormModalA11yService();

  await t.test('generates accessible alertdialog attributes for dirty form prompt', () => {
    const attrs = service.getModalAriaAttributes(true);
    assert.equal(attrs['role'], 'alertdialog');
    assert.equal(attrs['aria-modal'], true);
    assert.equal(attrs['aria-labelledby'], 'unsaved-changes-title');
    assert.equal(attrs['aria-hidden'], false);
  });
});
