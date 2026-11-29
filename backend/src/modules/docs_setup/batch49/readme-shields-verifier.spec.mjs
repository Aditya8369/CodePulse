import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ReadmeShieldsVerifierService } from './readme-shields-verifier.service.ts';

test('ReadmeShieldsVerifierService [L1-DOCS-SETUP-050]', async (t) => {
  const service = new ReadmeShieldsVerifierService();
  const sample = '[![CI](https://img.shields.io/github/workflow/status/code-with-abhi-i5/CodePulse/ci)](https://github.com/code-with-abhi-i5/CodePulse) [![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/code-with-abhi-i5/CodePulse)';

  await t.test('verifies shields.io badges in README markdown', () => {
    const res = service.verifyShieldsBadges(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasCiBadge, true);
    assert.equal(res.hasCoverageBadge, true);
  });
});
