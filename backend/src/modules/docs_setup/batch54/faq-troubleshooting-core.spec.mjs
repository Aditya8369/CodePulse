import { test } from "node:test";
import assert from "node:assert/strict";
import { FaqTroubleshootingCoreService } from "./faq-troubleshooting-core.service.ts";

test("FaqTroubleshootingCoreService [L1-DOCS-SETUP-005]", async (t) => {
  const service = new FaqTroubleshootingCoreService();
  const sample = "### Port Collision (EADDRINUSE)\nCheck running processes via lsof -i or provide PORT=3005";

  await t.test("verifies core WebSockets port collision FAQ section", () => {
    const res = service.verifyFaqCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasPortCollisionTitle, true);
    assert.equal(res.hasResolutionSteps, true);
  });
});
