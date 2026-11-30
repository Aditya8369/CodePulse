import { test } from "node:test";
import assert from "node:assert/strict";
import { GuidelinesResponsiveService } from "./guidelines-responsive.service.ts";

test("GuidelinesResponsiveService [L1-DOCS-SETUP-017]", async (t) => {
  const service = new GuidelinesResponsiveService();
  const sample = "tsx\n<div className=\"w-full sm:w-1/2 md:w-1/3 p-4\">\n  <Card />\n</div>\n";

  await t.test("verifies shadcn responsive rules and code formatting for mobile/tablet", () => {
    const res = service.verifyGuidelinesResponsive(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasMobileFriendlyCodeBlocks, true);
    assert.equal(res.hasShadcnResponsiveRules, true);
  });
});
