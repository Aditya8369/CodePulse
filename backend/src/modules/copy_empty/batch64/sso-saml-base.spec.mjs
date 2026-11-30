import { test } from "node:test";
import assert from "node:assert/strict";
import { SsoSamlBaseService } from "./sso-saml-base.service.ts";

test("SsoSamlBaseService [L1-COPY-EMPTY-004]", async (t) => {
  await t.test("returns grammatically correct SAML 2.0 description", () => {
    const svc = new SsoSamlBaseService();
    assert.match(svc.getSamlCopy(), /Security Assertion Markup Language/);
  });
});
