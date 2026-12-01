import { test } from "node:test";
import assert from "node:assert/strict";
import { PostgresRlsDarkService } from "./postgres-rls-dark.service.ts";

test("PostgresRlsDarkService [L1-DOCS-SETUP-023]", async (t) => {
  const service = new PostgresRlsDarkService();
  const sample = "ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;\nSET ROLE guest_user;";

  await t.test("verifies SQL statements and role switching commands in dark theme", () => {
    const res = service.verifyPostgresRlsDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasSqlHighlighting, true);
    assert.equal(res.hasRoleSwitchVerification, true);
  });
});
