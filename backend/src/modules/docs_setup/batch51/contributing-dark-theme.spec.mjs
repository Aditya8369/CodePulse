import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ContributingDarkThemeService } from './contributing-dark-theme.service.ts';

test('ContributingDarkThemeService [L1-DOCS-SETUP-028]', async (t) => {
  const service = new ContributingDarkThemeService();
  const sample = '### Branch Naming\n- Use `feat/` for new features\n- Use `fix/` for bug fixes\n### Commit Message Conventions\n- Follow Conventional Commits format';

  await t.test('verifies dark theme readability for contributing callouts', () => {
    const res = service.verifyContributingDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasReadableCodeCallouts, true);
    assert.equal(res.hasConventionGuidelines, true);
  });
});
