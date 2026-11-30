import { test } from "node:test";
import assert from "node:assert/strict";
import { SsoSamlDarkService } from "./sso-saml-dark.service.ts";

test("SsoSamlDarkService [L1-COPY-EMPTY-024]", async (t) => {
  await t.test("provides high contrast dark typography and SAML description", () => {
    const svc = new SsoSamlDarkService();
    const props = svc.getSamlDarkProps();
    assert.match(props.titleClass, /text-zinc-100/);
    assert.match(props.text, /SAML 2.0 Identity Providers/);
  });
});
