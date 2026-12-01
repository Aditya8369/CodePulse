import { test } from "node:test";
import assert from "node:assert/strict";
import { LicenseHeaderResponsiveService } from "./license-header-responsive.service.ts";

test("LicenseHeaderResponsiveService [L1-DOCS-SETUP-019]", async (t) => {
  const service = new LicenseHeaderResponsiveService();
  const sample = "/**\n * SPDX-License-Identifier: MIT\n * Copyright (c) 2026 CodePulse\n */";

  await t.test("verifies license comments wrap cleanly within mobile viewport boundaries", () => {
    const res = service.verifyLicenseHeaderResponsive(sample, 80);
    assert.equal(res.isValid, true);
    assert.equal(res.isNarrowViewportWrapped, true);
    assert.equal(res.hasSpdxIdentifier, true);
  });
});
