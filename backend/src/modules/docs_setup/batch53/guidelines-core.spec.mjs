import { test } from "node:test";
import assert from "node:assert/strict";
import { GuidelinesCoreService } from "./guidelines-core.service.ts";

test("GuidelinesCoreService [L1-DOCS-SETUP-007]", async (t) => {
  const service = new GuidelinesCoreService();
  const sample = "### Frontend Component Guidelines\n- All components must use strict TypeScript interfaces.\n- Reusable UI primitives must be built on shadcn/ui.";

  await t.test("verifies core TypeScript and shadcn guidelines", () => {
    const res = service.verifyGuidelinesCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasTypeScriptRules, true);
    assert.equal(res.hasShadcnUiStandards, true);
  });
});
