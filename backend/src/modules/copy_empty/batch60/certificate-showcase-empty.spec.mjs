import { test } from "node:test";
import assert from "node:assert/strict";
import { CertificateShowcaseEmptyService } from "./certificate-showcase-empty.service.ts";

test("CertificateShowcaseEmptyService [L1-COPY-EMPTY-043]", async (t) => {
  await t.test("provides empty showcase content", () => {
    const svc = new CertificateShowcaseEmptyService();
    const data = svc.getEmptyShowcaseProps();
    assert.equal(data.title, "No Earned Certificates Yet");
    assert.equal(data.cta, "Explore Certification Tracks");
  });
});
