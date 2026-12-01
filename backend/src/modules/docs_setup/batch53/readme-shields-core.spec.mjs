import { test } from "node:test";
import assert from "node:assert/strict";
import { ReadmeShieldsCoreService } from "./readme-shields-core.service.ts";

test("ReadmeShieldsCoreService [L1-DOCS-SETUP-010]", async (t) => {
  const service = new ReadmeShieldsCoreService();
  const sample = "[![CI Status](https://img.shields.io/github/actions/workflow/status/code-with-abhi-i5/CodePulse/ci.yml)](https://github.com/code-with-abhi-i5/CodePulse/actions)\n[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/code-with-abhi-i5/CodePulse)";

  await t.test("verifies core CI status and test coverage shields", () => {
    const res = service.verifyShieldsCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasCiBadge, true);
    assert.equal(res.hasCoverageBadge, true);
  });
});
