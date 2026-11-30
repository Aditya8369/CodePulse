import { test } from "node:test";
import assert from "node:assert/strict";
import { LicenseHeaderCoreService } from "./license-header-core.service.ts";

test("LicenseHeaderCoreService [L1-DOCS-SETUP-009]", async (t) => {
  const service = new LicenseHeaderCoreService();
  const sample = "/* SPDX-License-Identifier: MIT\n * Copyright (c) 2026 CodePulse Contributors */";

  await t.test("verifies core MIT license header and copyright declaration", () => {
    const res = service.verifyLicenseHeaderCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasMitLicense, true);
    assert.equal(res.hasCopyrightYear, true);
  });
});
