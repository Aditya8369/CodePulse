import { test } from "node:test";
import assert from "node:assert/strict";
import { PrTemplateMobileService } from "./pr-template-mobile.service.ts";

test("PrTemplateMobileService [L1-DOCS-SETUP-014]", async (t) => {
  const service = new PrTemplateMobileService();
  const sample = "### Pull Request Checklist\n- [ ] Closes #\n- [ ] Tested on mobile viewports";

  await t.test("verifies mobile checklist item and issue reference tag", () => {
    const res = service.verifyPrTemplateMobile(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasMobileChecklist, true);
    assert.equal(res.hasIssueReference, true);
  });
});
