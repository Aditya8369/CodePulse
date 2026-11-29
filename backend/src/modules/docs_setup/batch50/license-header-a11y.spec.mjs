import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LicenseHeaderA11yService } from './license-header-a11y.service.ts';

test('LicenseHeaderA11yService [L1-DOCS-SETUP-039]', async (t) => {
  const service = new LicenseHeaderA11yService();

  await t.test('verifies clear readability of license header comments', () => {
    const res = service.verifyLicenseComments('// Copyright 2026 CodePulse - MIT License');
    assert.equal(res.isPlainAsciiReadable, true);
  });
});
