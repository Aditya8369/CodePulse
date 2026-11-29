import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UrlSchemaValidatorService } from './url-schema-validator.service.ts';

test('UrlSchemaValidatorService [L2-FORMS-FEEDBACK-002]', async (t) => {
  const service = new UrlSchemaValidatorService();

  await t.test('validates https urls', () => {
    const ok = service.validateUrl('https://example.com/repo');
    assert.equal(ok.isValid, true);
    assert.equal(ok.protocol, 'https:');
  });

  await t.test('rejects http or malformed urls', () => {
    const http = service.validateUrl('http://example.com');
    assert.equal(http.isValid, false);
    assert.equal(http.error, 'HTTPS protocol required');

    const bad = service.validateUrl('not-a-url');
    assert.equal(bad.isValid, false);
    assert.equal(bad.error, 'Malformed URL');
  });
});
