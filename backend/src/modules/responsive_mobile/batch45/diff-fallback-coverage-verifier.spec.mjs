import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DiffFallbackCoverageVerifierService } from './diff-fallback-coverage-verifier.service.ts';

test('DiffFallbackCoverageVerifierService [L2-RESPONSIVE-MOBILE-045]', async (t) => {
  const service = new DiffFallbackCoverageVerifierService();

  await t.test('verifies diff resolution matrix', () => {
    const res = service.verifyDiffResolution([
      { mode: 'split', width: 375 },
      { mode: 'split', width: 1200 }
    ]);
    assert.equal(res.allValid, true);
    assert.equal(res.testCasesRun, 2);
  });
});
