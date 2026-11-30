import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ReadmeShieldsDarkThemeService } from './readme-shields-dark-theme.service.ts';

test('ReadmeShieldsDarkThemeService [L1-DOCS-SETUP-030]', async (t) => {
  const service = new ReadmeShieldsDarkThemeService();
  const sample = '![Build Status](https://img.shields.io/github/actions/workflow/status/code-with-abhi-i5/CodePulse/ci.yml?style=flat-square)';

  await t.test('verifies high-contrast dark theme badge formatting', () => {
    const res = service.verifyShieldsDarkTheme(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasThemeAwareBadgeStyle, true);
    assert.equal(res.hasValidAltText, true);
  });
});
