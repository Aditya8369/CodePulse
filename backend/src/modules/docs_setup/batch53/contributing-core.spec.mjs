import { test } from "node:test";
import assert from "node:assert/strict";
import { ContributingCoreService } from "./contributing-core.service.ts";

test("ContributingCoreService [L1-DOCS-SETUP-008]", async (t) => {
  const service = new ContributingCoreService();
  const sample = "### Contributing Conventions\n- Branches must start with feat/ or fix/\n- Follow Conventional Commits format (feat:, fix:)";

  await t.test("verifies core contributing rules and commit conventions", () => {
    const res = service.verifyContributingCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasConventionalCommits, true);
    assert.equal(res.hasBranchPrefixes, true);
  });
});
