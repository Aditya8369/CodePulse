import test from 'node:test';
import assert from 'node:assert/strict';
import { UrlInputA11yService } from './url-input-a11y.service.ts';

test('UrlInputA11yService [L2-FORMS-FEEDBACK-032]', async (t) => {
  const service = new UrlInputA11yService();

  await t.test('provides accessible URL input attributes and links error messages', () => {
    const invalid = service.getUrlInputAttributes(false, 'url-err');
    assert.equal(invalid['type'], 'url');
    assert.equal(invalid['aria-invalid'], true);
    assert.equal(invalid['aria-errormessage'], 'url-err');

    const valid = service.getUrlInputAttributes(true);
    assert.equal(valid['aria-invalid'], false);
    assert.equal(valid['aria-errormessage'], undefined);
  });
});
