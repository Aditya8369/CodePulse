import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PostgresRlsGuideVerifierService } from './postgres-rls-guide-verifier.service.ts';

test('PostgresRlsGuideVerifierService [L1-DOCS-SETUP-043]', async (t) => {
  const service = new PostgresRlsGuideVerifierService();
  const guide = '# PostgreSQL RLS Guide\nENABLE ROW LEVEL SECURITY;\nSET ROLE authenticated;';

  await t.test('verifies PostgreSQL RLS policy testing documentation', () => {
    const res = service.verifyRlsGuide(guide);
    assert.equal(res.isValid, true);
  });
});
