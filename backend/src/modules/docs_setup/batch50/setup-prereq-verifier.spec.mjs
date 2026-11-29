import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SetupPrereqVerifierService } from './setup-prereq-verifier.service.ts';

test('SetupPrereqVerifierService [L1-DOCS-SETUP-041]', async (t) => {
  const service = new SetupPrereqVerifierService();
  const doc = '## Prerequisites\n- Node >= 22\n- pnpm >= 9';

  await t.test('verifies prerequisites documentation', () => {
    const res = service.verifyPrerequisites(doc);
    assert.equal(res.isValid, true);
  });
});
