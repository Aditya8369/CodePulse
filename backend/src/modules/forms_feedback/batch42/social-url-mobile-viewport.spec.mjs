import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SocialUrlMobileViewportService } from './social-url-mobile-viewport.service.ts';

test('SocialUrlMobileViewportService [L2-FORMS-FEEDBACK-012]', async (t) => {
  const service = new SocialUrlMobileViewportService();

  await t.test('validates url and stacks error badge on mobile viewports', () => {
    const res = service.validateSocialUrlMobile('http://github.com', 'github', 375);
    assert.equal(res.isValid, false);
    assert.equal(res.error, 'Must start with https://');
    assert.equal(res.badgeLayout, 'stacked');
  });

  await t.test('allows valid https urls', () => {
    const valid = service.validateSocialUrlMobile('https://github.com', 'github', 375);
    assert.equal(valid.isValid, true);
  });
});
