import { test } from "node:test";
import assert from "node:assert/strict";
import { ContributingResponsiveService } from "./contributing-responsive.service.ts";

test("ContributingResponsiveService [L1-DOCS-SETUP-018]", async (t) => {
  const service = new ContributingResponsiveService();
  const sample = "### Responsive Contributing Flow\n- feat/feature-name for new features\nUse git checkout -b to create your branch.";

  await t.test("verifies mobile-responsive contributing guidelines", () => {
    const res = service.verifyContributingResponsive(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasResponsiveLists, true);
    assert.equal(res.hasGitBranchInstructions, true);
  });
});
