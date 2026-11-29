import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ContributingA11yService } from './contributing-a11y.service.ts';

test('ContributingA11yService [L1-DOCS-SETUP-038]', async (t) => {
  const service = new ContributingA11yService();
  const doc = '# Contributing Guide\n## Workflow\n- Follow branch conventions';

  await t.test('asserts semantic heading hierarchy', () => {
    const res = service.verifyContributingA11y(doc);
    assert.equal(res.hasSemanticHeadings, true);
  });
});
