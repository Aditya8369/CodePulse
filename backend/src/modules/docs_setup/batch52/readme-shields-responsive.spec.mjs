import { test } from "node:test";
import assert from "node:assert/strict";
import { ReadmeShieldsResponsiveService } from "./readme-shields-responsive.service.ts";

test("ReadmeShieldsResponsiveService [L1-DOCS-SETUP-020]", async (t) => {
  const service = new ReadmeShieldsResponsiveService();
  const sample = "<p align=\"center\">\n  <img src=\"https://img.shields.io/badge/coverage-100%25-brightgreen\" alt=\"Coverage\" />\n</p>";

  await t.test("verifies responsive centered badge wrapper for mobile and tablet", () => {
    const res = service.verifyShieldsResponsive(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.isInlineBadgeRow, true);
    assert.equal(res.hasBadges, true);
  });
});
