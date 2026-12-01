import { test } from "node:test";
import assert from "node:assert/strict";
import { PrTemplateCoreService } from "./pr-template-core.service.ts";

test("PrTemplateCoreService [L1-DOCS-SETUP-004]", async (t) => {
  const service = new PrTemplateCoreService();
  const sample = "### PR Description\nCloses #\n### Checklist\n- [ ] Clean build and tests";

  await t.test("verifies core PR template NSoC tagging and checklist", () => {
    const res = service.verifyPrTemplateCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasNsocTag, true);
    assert.equal(res.hasChecklist, true);
  });
});
