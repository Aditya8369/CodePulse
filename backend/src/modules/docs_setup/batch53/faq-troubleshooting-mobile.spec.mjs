import { test } from "node:test";
import assert from "node:assert/strict";
import { FaqTroubleshootingMobileService } from "./faq-troubleshooting-mobile.service.ts";

test("FaqTroubleshootingMobileService [L1-DOCS-SETUP-015]", async (t) => {
  const service = new FaqTroubleshootingMobileService();
  const sample = "### WebSockets Port Collision\nIf port is occupied by stale process, override via PORT=3002 or kill PID.";

  await t.test("verifies concise mobile troubleshooting guide for port conflicts", () => {
    const res = service.verifyFaqMobile(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasPortCollisionSection, true);
    assert.equal(res.hasKillCommand, true);
  });
});
