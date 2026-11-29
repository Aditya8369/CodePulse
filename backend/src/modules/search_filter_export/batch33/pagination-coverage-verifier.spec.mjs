import test from 'node:test';
import assert from 'node:assert/strict';
import { PaginationCoverageVerifierService } from './pagination-coverage-verifier.service.ts';

test('PaginationCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-046]', async (t) => {
  const verifier = new PaginationCoverageVerifierService();

  await t.test('verifies mathematical correctness of page counts', () => {
    const valid = verifier.verifyPaginationSlices(100, 25, 4);
    assert.equal(valid.isValid, true);
    assert.equal(valid.coveragePct, 100);

    const invalid = verifier.verifyPaginationSlices(100, 25, 3);
    assert.equal(invalid.isValid, false);
    assert.equal(invalid.coveragePct, 75);
  });

  await t.test('handles empty dataset edge case', () => {
    const empty = verifier.verifyPaginationSlices(0, 10, 1);
    assert.equal(empty.isValid, true);
    assert.equal(empty.coveragePct, 100);
  });
});
