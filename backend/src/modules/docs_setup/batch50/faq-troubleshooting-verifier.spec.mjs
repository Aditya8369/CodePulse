import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FaqTroubleshootingVerifierService } from './faq-troubleshooting-verifier.service.ts';

test('FaqTroubleshootingVerifierService [L1-DOCS-SETUP-045]', async (t) => {
  const service = new FaqTroubleshootingVerifierService();
  const doc = '### FAQ\nIf you see EADDRINUSE error, override using PORT=3001 or kill the conflicting PID.';

  await t.test('verifies websockets port troubleshooting instructions', () => {
    const res = service.verifyFaqSection(doc);
    assert.equal(res.isValid, true);
  });
});
