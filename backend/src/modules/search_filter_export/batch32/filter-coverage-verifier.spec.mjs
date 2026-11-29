import test from 'node:test';
import assert from 'node:assert/strict';
import { FilterCoverageVerifierService } from './filter-coverage-verifier.service.ts';

test('FilterCoverageVerifierService [L2-SEARCH-FILTER-EXPORT-050]', async (t) => {
  const verifier = new FilterCoverageVerifierService();

  await t.test('verifies complete filter reset integrity', () => {
    const initial = { language: 'Rust', search: 'memory', tags: ['safe'] };
    const validReset = { language: null, search: '', tags: [] };
    const res = verifier.verifyFilterResetIntegrity(initial, validReset);
    assert.equal(res.isPristine, true);
    assert.deepEqual(res.unclearedKeys, []);
  });

  await t.test('flags uncleared filter keys', () => {
    const initial = { category: 'security' };
    const invalidReset = { category: 'security' };
    const res = verifier.verifyFilterResetIntegrity(initial, invalidReset);
    assert.equal(res.isPristine, false);
    assert.deepEqual(res.unclearedKeys, ['category']);
  });
});
