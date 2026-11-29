import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GuidelinesVerifierService } from './guidelines-verifier.service.ts';

test('GuidelinesVerifierService [L1-DOCS-SETUP-047]', async (t) => {
  const service = new GuidelinesVerifierService();
  const doc = `# Developer Guidelines
- Require strict type safety across services.
- Use shadcn components located in @/components/ui.`;

  await t.test('verifies typescript and shadcn guideline definitions', () => {
    const res = service.verifyGuidelines(doc);
    assert.equal(res.isValid, true);
  });
});
