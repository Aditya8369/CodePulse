import test from 'node:test';
import assert from 'node:assert/strict';
import { SubmitButtonA11yService } from './submit-button-a11y.service.ts';

test('SubmitButtonA11yService [L2-FORMS-FEEDBACK-033]', async (t) => {
  const service = new SubmitButtonA11yService();

  await t.test('manages aria-busy and aria-disabled dynamically', () => {
    const busy = service.getButtonAttributes(true);
    assert.equal(busy['aria-busy'], true);
    assert.equal(busy['aria-disabled'], true);

    const idle = service.getButtonAttributes(false);
    assert.equal(idle['aria-busy'], false);
    assert.equal(idle['aria-disabled'], false);
  });
});
