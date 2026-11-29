import test from 'node:test';
import assert from 'node:assert/strict';
import { SearchKeywordsCoverageVerifier } from './search-keywords-coverage-verifier.service.ts';

test('SearchKeywordsCoverageVerifier [L2-SEARCH-FILTER-EXPORT-049]', async (t) => {
  const verifier = new SearchKeywordsCoverageVerifier();

  await t.test('validates bounded keyword lists without duplicates', () => {
    const valid = ['react', 'next', 'tailwind'];
    const res = verifier.verifyStoreBounds(valid, 5);
    assert.equal(res.withinBounds, true);
    assert.equal(res.hasDuplicates, false);
    assert.equal(res.count, 3);
  });

  await t.test('detects limit overflows and case-insensitive duplicates', () => {
    const dup = ['react', 'React'];
    assert.equal(verifier.verifyStoreBounds(dup, 5).hasDuplicates, true);
    const overflow = ['1', '2', '3', '4', '5', '6'];
    assert.equal(verifier.verifyStoreBounds(overflow, 5).withinBounds, false);
  });
});
