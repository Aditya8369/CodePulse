import test from 'node:test';
import assert from 'node:assert/strict';
import { SocialUrlCoverageVerifierService } from './social-url-coverage-verifier.service.ts';

test('SocialUrlCoverageVerifierService [L2-FORMS-FEEDBACK-042]', async (t) => {
  const verifier = new SocialUrlCoverageVerifierService();

  await t.test('verifies HTTPS enforcement on candidate URLs', () => {
    assert.equal(verifier.verifyHttpsProtocolStrict('https://github.com/code'), true);
    assert.equal(verifier.verifyHttpsProtocolStrict('http://github.com/code'), false);
    assert.equal(verifier.verifyHttpsProtocolStrict('invalid'), false);
  });
});
