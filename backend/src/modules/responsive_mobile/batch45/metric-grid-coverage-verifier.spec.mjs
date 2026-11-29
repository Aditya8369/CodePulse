import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MetricGridCoverageVerifierService } from './metric-grid-coverage-verifier.service.ts';

test('MetricGridCoverageVerifierService [L2-RESPONSIVE-MOBILE-043]', async (t) => {
  const service = new MetricGridCoverageVerifierService();

  await t.test('verifies responsive grid classes contain required breakpoint tokens', () => {
    const res = service.verifyGridBreakpoints('grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4');
    assert.equal(res.hasAllBreakpoints, true);
  });
});
