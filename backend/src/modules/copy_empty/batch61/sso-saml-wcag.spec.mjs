import { test } from "node:test";
import assert from "node:assert/strict";
import { SsoSamlWcagService } from "./sso-saml-wcag.service.ts";

test("SsoSamlWcagService [L1-COPY-EMPTY-034]", async (t) => {
  await t.test("provides SAML accessibility IDs and descriptive copy", () => {
    const svc = new SsoSamlWcagService();
    const props = svc.getSamlAccessibilityProps();
    assert.equal(props.labelId, "sso-saml-label");
    assert.match(props.descriptionText, /SAML 2.0 Web Browser SSO/);
  });
});
