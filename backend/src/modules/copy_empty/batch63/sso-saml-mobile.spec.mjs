import { test } from "node:test";
import assert from "node:assert/strict";
import { SsoSamlMobileService } from "./sso-saml-mobile.service.ts";

test("SsoSamlMobileService [L1-COPY-EMPTY-014]", async (t) => {
  await t.test("provides verified SAML 2.0 copy for mobile screens", () => {
    const svc = new SsoSamlMobileService();
    const res = svc.getMobileSamlCopy();
    assert.equal(res.title, "Enterprise SAML 2.0");
    assert.match(res.copy, /Identity Providers such as Okta or Azure AD/);
  });
});
