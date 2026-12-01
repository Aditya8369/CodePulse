import { test } from "node:test";
import assert from "node:assert/strict";
import { SetupPrereqMobileService } from "./setup-prereq-mobile.service.ts";

test("SetupPrereqMobileService [L1-DOCS-SETUP-011]", async (t) => {
  const service = new SetupPrereqMobileService();
  const sample = "### Mobile Prerequisites Checklist\n- Node 22 (LTS)\n- pnpm 9+ package manager";

  await t.test("verifies mobile-optimized prerequisite checklist", () => {
    const res = service.verifySetupPrereqMobile(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasMobileCheckmarkList, true);
    assert.equal(res.hasVersionTargets, true);
  });
});
