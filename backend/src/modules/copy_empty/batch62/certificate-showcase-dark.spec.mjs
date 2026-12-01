import { test } from "node:test";
import assert from "node:assert/strict";
import { CertificateShowcaseDarkService } from "./certificate-showcase-dark.service.ts";

test("CertificateShowcaseDarkService [L1-COPY-EMPTY-023]", async (t) => {
  await t.test("provides dark theme styling for empty certificate showcase", () => {
    const svc = new CertificateShowcaseDarkService();
    const data = svc.getDarkShowcaseProps();
    assert.match(data.containerClass, /border-zinc-800/);
    assert.match(data.ctaClass, /bg-emerald-500/);
  });
});
