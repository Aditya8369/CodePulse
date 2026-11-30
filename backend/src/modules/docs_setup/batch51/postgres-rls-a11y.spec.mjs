import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PostgresRlsA11yService } from './postgres-rls-a11y.service.ts';

test('PostgresRlsA11yService [L1-DOCS-SETUP-033]', async (t) => {
  const service = new PostgresRlsA11yService();
  const sample = '```sql\nALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;\nSET ROLE test_user;\n```';

  await t.test('verifies accessible sql snippets and RLS testing steps', () => {
    const res = service.verifyRlsGuideA11y(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasCodeLanguageSpec, true);
    assert.equal(res.hasPolicyTestSteps, true);
  });
});
