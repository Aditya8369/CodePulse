import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PrTemplateA11yService } from './pr-template-a11y.service.ts';

test('PrTemplateA11yService [L1-DOCS-SETUP-034]', async (t) => {
  const service = new PrTemplateA11yService();
  const sample = `### Pull Request Checklist
- [ ] Closes # (NSoC issue reference)
- [ ] 100% test coverage passing`;

  await t.test('verifies accessible PR template checklist and tagging', () => {
    const res = service.verifyPrTemplateA11y(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasCheckboxesWithLabels, true);
    assert.equal(res.hasNsocTagging, true);
  });
});
