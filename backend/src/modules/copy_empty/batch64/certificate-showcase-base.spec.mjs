import { test } from "node:test";
import assert from "node:assert/strict";
import { CertificateShowcaseBaseService } from "./certificate-showcase-base.service.ts";

test("CertificateShowcaseBaseService [L1-COPY-EMPTY-003]", async (t) => {
  await t.test("provides base empty certificate showcase data", () => {
    const svc = new CertificateShowcaseBaseService();
    const data = svc.getEmptyShowcaseData();
    assert.equal(data.headline, "No Certificates Available");
    assert.equal(data.cta, "Browse Challenges");
  });
});
