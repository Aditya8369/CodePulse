import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PrTemplateVerifierService } from './pr-template-verifier.service.ts';

test('PrTemplateVerifierService [L1-DOCS-SETUP-044]', async (t) => {
  const service = new PrTemplateVerifierService();
  const template = '## Description\nCloses #123\n### Checklist\n- [ ] Tests passed';

  await t.test('verifies PR template tags and checklist', () => {
    const res = service.verifyPrTemplate(template);
    assert.equal(res.isValid, true);
  });
});
