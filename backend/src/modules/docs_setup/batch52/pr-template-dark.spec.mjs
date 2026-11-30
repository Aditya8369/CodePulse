import { test } from "node:test";
import assert from "node:assert/strict";
import { PrTemplateDarkService } from "./pr-template-dark.service.ts";

test("PrTemplateDarkService [L1-DOCS-SETUP-024]", async (t) => {
  const service = new PrTemplateDarkService();
  const sample = "### PR Checklist\n- [ ] Closes #\n- [ ] 100% test coverage verified with native node test runner";

  await t.test("verifies dark theme checklist readability and closing tag", () => {
    const res = service.verifyPrTemplateDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasContrastingChecklist, true);
    assert.equal(res.hasMandatoryNsocTag, true);
  });
});
