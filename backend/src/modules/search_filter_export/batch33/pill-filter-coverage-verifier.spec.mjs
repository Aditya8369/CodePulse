import test from 'node:test';
import assert from 'node:assert/strict';
import { PillFilterCoverageVerifierService } from './pill-filter-coverage-verifier.service.ts';

test('PillFilterCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-044]', async (t) => {
  const verifier = new PillFilterCoverageVerifierService();

  await t.test('verifies addition and deletion toggle transitions', () => {
    assert.equal(verifier.verifyPillStateTransitions(['React'], 'Vue', ['React', 'Vue']), true);
    assert.equal(verifier.verifyPillStateTransitions(['React', 'Vue'], 'Vue', ['React']), true);
    assert.equal(verifier.verifyPillStateTransitions(['React'], 'React', []), true);
  });
});
