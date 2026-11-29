import test from 'node:test';
import assert from 'node:assert/strict';
import { BioCountdownA11yService } from './bio-countdown-a11y.service.ts';

test('BioCountdownA11yService [L2-FORMS-FEEDBACK-036]', async (t) => {
  const service = new BioCountdownA11yService();

  await t.test('generates polite live region announcements for countdown changes', () => {
    const normal = service.getCountdownAriaAttributes(50, 250);
    assert.equal(normal['aria-live'], 'polite');
    assert.equal(normal.text, '50 characters remaining of 250');

    const over = service.getCountdownAriaAttributes(-5, 250);
    assert.equal(over.text, '5 characters over the 250 limit');
  });
});
