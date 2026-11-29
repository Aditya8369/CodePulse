import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TableOverflowCoverageVerifierService } from './table-overflow-coverage-verifier.service.ts';

test('TableOverflowCoverageVerifierService [L2-RESPONSIVE-MOBILE-042]', async (t) => {
  const service = new TableOverflowCoverageVerifierService();

  await t.test('verifies overflow-x-auto container inclusion', () => {
    const res = service.verifyScrollContainer('w-full overflow-x-auto border');
    assert.equal(res.isCompliant, true);
  });
});
