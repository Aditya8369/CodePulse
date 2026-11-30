import { test } from "node:test";
import assert from "node:assert/strict";
import { SetupPrereqDarkService } from "./setup-prereq-dark.service.ts";

test("SetupPrereqDarkService [L1-DOCS-SETUP-021]", async (t) => {
  const service = new SetupPrereqDarkService();
  const sample = "### Development Prerequisites\n- **Node 22** or higher (LTS)\n- Run pnpm install at repository root";

  await t.test("verifies dark theme prerequisite callouts", () => {
    const res = service.verifySetupPrereqDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasNodePrereq, true);
    assert.equal(res.hasPnpmPrereq, true);
  });
});
