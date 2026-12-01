import { test } from "node:test";
import assert from "node:assert/strict";
import { SetupPrereqCoreService } from "./setup-prereq-core.service.ts";

test("SetupPrereqCoreService [L1-DOCS-SETUP-001]", async (t) => {
  const service = new SetupPrereqCoreService();
  const sample = "### Setup Prerequisites\n- Node 22 (LTS)\n- pnpm package manager";

  await t.test("verifies local development prerequisites", () => {
    const res = service.verifySetupPrereqCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasNode22Prereq, true);
    assert.equal(res.hasPnpmPrereq, true);
  });
});
