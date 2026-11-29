import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ContributingConventionsVerifierService } from './contributing-conventions-verifier.service.ts';

test('ContributingConventionsVerifierService [L1-DOCS-SETUP-048]', async (t) => {
  const service = new ContributingConventionsVerifierService();
  const guide = `# Contributing
- Branches: feat/issue-123-slug, fix/issue-123-slug
- Commits: Conventional Commits standard (feat(...), fix(...))`;

  await t.test('verifies contributing guide conventions', () => {
    const res = service.verifyContributingGuide(guide);
    assert.equal(res.isValid, true);
  });
});
