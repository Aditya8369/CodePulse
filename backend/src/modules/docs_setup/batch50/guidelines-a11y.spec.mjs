import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GuidelinesA11yService } from './guidelines-a11y.service.ts';

test('GuidelinesA11yService [L1-DOCS-SETUP-037]', async (t) => {
  const service = new GuidelinesA11yService();
  const doc = '## Guidelines\n```typescript\ninterface UserProps { id: string }\n```';

  await t.test('asserts accessible fenced code language indicators', () => {
    const res = service.verifyGuidelinesA11y(doc);
    assert.equal(res.hasFencedCodeLanguages, true);
  });
});
