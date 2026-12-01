import { test } from "node:test";
import assert from "node:assert/strict";
import { SsoSamlCopyService } from "./sso-saml-copy.service.ts";

test("SsoSamlCopyService [L1-COPY-EMPTY-044]", async (t) => {
  await t.test("provides grammatically verified SAML 2.0 description", () => {
    const svc = new SsoSamlCopyService();
    const copy = svc.getSamlDescription();
    assert.match(copy, /Configure SAML 2.0 Single Sign-On/);
    assert.match(copy, /identity provider/);
  });
});
