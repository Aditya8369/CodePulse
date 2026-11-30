import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SetupPrereqA11yService } from './setup-prereq-a11y.service.ts';

test('SetupPrereqA11yService [L1-DOCS-SETUP-031]', async (t) => {
  const service = new SetupPrereqA11yService();
  const sample = `### Prerequisites
- Node 22 or higher
- pnpm package manager`;

  await t.test('verifies semantic headings and prerequisite dependencies', () => {
    const res = service.verifySetupPrereqA11y(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasSemanticPrereqList, true);
    assert.equal(res.hasNodePnpmSpec, true);
  });
});
