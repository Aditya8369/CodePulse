import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SocialUrlDarkThemeService } from './social-url-dark-theme.service.ts';

test('SocialUrlDarkThemeService [L2-FORMS-FEEDBACK-022]', async (t) => {
  const service = new SocialUrlDarkThemeService();

  await t.test('validates https social urls correctly', () => {
    const valid = service.validateUrl('https://github.com/torvalds', 'github', true, false);
    assert.equal(valid.isValid, true);
    assert.equal(valid.error, undefined);
  });

  await t.test('rejects non-https or malformed urls and supplies dark theme error borders', () => {
    const invalid = service.validateUrl('http://github.com/torvalds', 'github', true, true);
    assert.equal(invalid.isValid, false);
    assert.equal(invalid.error, 'Only secure HTTPS URLs are permitted');
    assert.equal(invalid.inputBorder, '#ff4d4f');
    assert.equal(invalid.inputBg, '#000000');
  });
});
