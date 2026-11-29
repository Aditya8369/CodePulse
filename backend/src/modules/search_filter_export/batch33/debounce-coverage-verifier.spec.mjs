import test from 'node:test';
import assert from 'node:assert/strict';
import { DebounceCoverageVerifierService } from './debounce-coverage-verifier.service.ts';

test('DebounceCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-041]', async (t) => {
  const verifier = new DebounceCoverageVerifierService();

  await t.test('verifies timing window within acceptable tolerance bounds', () => {
    assert.equal(verifier.verifyTimingWindow(310, 300, 30), true);
    assert.equal(verifier.verifyTimingWindow(290, 300, 30), true);
    assert.equal(verifier.verifyTimingWindow(400, 300, 30), false);
  });
});
