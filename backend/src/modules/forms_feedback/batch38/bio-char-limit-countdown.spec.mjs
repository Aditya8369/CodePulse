import test from 'node:test';
import assert from 'node:assert/strict';
import { BioCharLimitCountdownService } from './bio-char-limit-countdown.service.ts';

test('BioCharLimitCountdownService [L2-FORMS-FEEDBACK-056]', async (t) => {
  const service = new BioCharLimitCountdownService(100);

  await t.test('calculates countdown and flags near-limit and over-limit states', () => {
    const normal = service.getCountdownState('Hello world');
    assert.equal(normal.currentLength, 11);
    assert.equal(normal.remaining, 89);
    assert.equal(normal.isNearLimit, false);
    assert.equal(normal.isOverLimit, false);

    const near = service.getCountdownState('a'.repeat(85));
    assert.equal(near.remaining, 15);
    assert.equal(near.isNearLimit, true);

    const over = service.getCountdownState('a'.repeat(105));
    assert.equal(over.remaining, -5);
    assert.equal(over.isOverLimit, true);
  });
});
