import { test } from "node:test";
import assert from "node:assert/strict";
import { PostgresRlsCoreService } from "./postgres-rls-core.service.ts";

test("PostgresRlsCoreService [L1-DOCS-SETUP-003]", async (t) => {
  const service = new PostgresRlsCoreService();
  const sample = "ALTER TABLE users ENABLE ROW LEVEL SECURITY;\nCREATE POLICY user_tenant_isolation ON users;";

  await t.test("verifies PostgreSQL RLS developer guide essentials", () => {
    const res = service.verifyPostgresRlsCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasRlsActivation, true);
    assert.equal(res.hasPolicyStatement, true);
  });
});
