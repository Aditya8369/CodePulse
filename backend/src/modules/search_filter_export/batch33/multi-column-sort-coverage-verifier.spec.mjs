import test from 'node:test';
import assert from 'node:assert/strict';
import { MultiColumnSortCoverageVerifierService } from './multi-column-sort-coverage-verifier.service.ts';

test('MultiColumnSortCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-042]', async (t) => {
  const verifier = new MultiColumnSortCoverageVerifierService();

  await t.test('verifies ascending and descending sorting contracts', () => {
    const asc = [{ score: 10 }, { score: 20 }, { score: 30 }];
    const desc = [{ score: 30 }, { score: 20 }, { score: 10 }];
    assert.equal(verifier.verifySortedOrder(asc, 'score', 'asc'), true);
    assert.equal(verifier.verifySortedOrder(desc, 'score', 'desc'), true);
    assert.equal(verifier.verifySortedOrder(asc, 'score', 'desc'), false);
  });
});
