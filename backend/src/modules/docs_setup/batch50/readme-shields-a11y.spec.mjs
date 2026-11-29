import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ReadmeShieldsA11yService } from './readme-shields-a11y.service.ts';

test('ReadmeShieldsA11yService [L1-DOCS-SETUP-040]', async (t) => {
  const service = new ReadmeShieldsA11yService();
  const md = '<img src="https://img.shields.io/ci" alt="CI Build Status" />';

  await t.test('asserts alt text attributes on badges', () => {
    const res = service.verifyShieldsA11y(md);
    assert.equal(res.hasAccessibleAltText, true);
  });
});
