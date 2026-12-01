import { test } from "node:test";
import assert from "node:assert/strict";
import { CertificateShowcaseWcagService } from "./certificate-showcase-wcag.service.ts";

test("CertificateShowcaseWcagService [L1-COPY-EMPTY-033]", async (t) => {
  await t.test("asserts accessible heading level and descriptive aria label", () => {
    const svc = new CertificateShowcaseWcagService();
    const data = svc.getShowcaseWcagProps();
    assert.equal(data.headingRole, "heading");
    assert.equal(data.ariaLevel, 3);
    assert.match(data.exploreAriaLabel, /Explore accredited coding certifications/);
  });
});
