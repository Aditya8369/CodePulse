import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BioCountdownService } from './bio-countdown.service.ts';

test('BioCountdownService [L2-FORMS-FEEDBACK-006]', async (t) => {
  const service = new BioCountdownService();

  await t.test('calculates remaining and status text', () => {
    const ok = service.calculateCountdown(50, 250);
    assert.equal(ok.remaining, 200);
    assert.equal(ok.isOverLimit, false);
    assert.equal(ok.statusText, '200 characters remaining');
  });

  await t.test('detects over limit', () => {
    const over = service.calculateCountdown(260, 250);
    assert.equal(over.remaining, -10);
    assert.equal(over.isOverLimit, true);
    assert.equal(over.statusText, '10 characters over limit');
  });
});
