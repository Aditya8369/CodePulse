import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LicenseHeaderDarkThemeService } from './license-header-dark-theme.service.ts';

test('LicenseHeaderDarkThemeService [L1-DOCS-SETUP-029]', async (t) => {
  const service = new LicenseHeaderDarkThemeService();
  const sample = `/**
 * SPDX-License-Identifier: MIT
 * Copyright (c) 2026 CodePulse Contributors
 */`;

  await t.test('verifies dark theme comment formatting and MIT license compliance', () => {
    const res = service.verifyLicenseHeaderDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasHighContrastCommentBlock, true);
    assert.equal(res.hasMitHeader, true);
  });
});
