import test from 'node:test';
import assert from 'node:assert/strict';
import { SocialUrlValidatorService } from './social-url-validator.service.ts';

test('SocialUrlValidatorService [L2-FORMS-FEEDBACK-052]', async (t) => {
  const service = new SocialUrlValidatorService();

  await t.test('validates approved HTTPS social domains', () => {
    assert.equal(service.validateUrl('https://github.com/developer').isValid, true);
    assert.equal(service.validateUrl('https://linkedin.com/in/developer').isValid, true);
  });

  await t.test('rejects HTTP protocol and unapproved domains', () => {
    assert.equal(service.validateUrl('http://github.com/user').isValid, false);
    assert.equal(service.validateUrl('https://malicious-site.xyz').isValid, false);
    assert.equal(service.validateUrl('not-a-url').isValid, false);
  });
});
