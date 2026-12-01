import { test } from "node:test";
import assert from "node:assert/strict";
import { CertificateShowcaseMobileService } from "./certificate-showcase-mobile.service.ts";

test("CertificateShowcaseMobileService [L1-COPY-EMPTY-013]", async (t) => {
  await t.test("provides compact layout and touch target for certificate empty state", () => {
    const svc = new CertificateShowcaseMobileService();
    const state = svc.getMobileShowcaseState();
    assert.match(state.containerClass, /px-4 py-8/);
    assert.match(state.buttonClass, /min-h-\[44px\]/);
  });
});
