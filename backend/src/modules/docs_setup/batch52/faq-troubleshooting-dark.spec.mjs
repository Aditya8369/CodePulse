import { test } from "node:test";
import assert from "node:assert/strict";
import { FaqTroubleshootingDarkService } from "./faq-troubleshooting-dark.service.ts";

test("FaqTroubleshootingDarkService [L1-DOCS-SETUP-025]", async (t) => {
  const service = new FaqTroubleshootingDarkService();
  const sample = "# EADDRINUSE Port Collision Fix\nexport WS_PORT=4001\npnpm dev:ws";

  await t.test("verifies diagnostic code block for dark theme troubleshooting", () => {
    const res = service.verifyFaqDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasPortOverrideBlock, true);
    assert.equal(res.hasEaddrinuseDiagnostic, true);
  });
});
