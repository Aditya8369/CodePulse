import { test } from "node:test";
import assert from "node:assert/strict";
import { PostgresRlsMobileService } from "./postgres-rls-mobile.service.ts";

test("PostgresRlsMobileService [L1-DOCS-SETUP-013]", async (t) => {
  const service = new PostgresRlsMobileService();
  const sample = "ALTER TABLE battles ENABLE ROW LEVEL SECURITY;\nCREATE POLICY battle_isolation ON battles;";

  await t.test("verifies concise SQL commands for mobile reading", () => {
    const res = service.verifyPostgresRlsMobile(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasConciseSqlSnippets, true);
    assert.equal(res.hasRlsEnableCommand, true);
  });
});
