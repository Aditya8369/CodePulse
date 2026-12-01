import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiKeysAdviceWcagService } from "./api-keys-advice-wcag.service.ts";

test("ApiKeysAdviceWcagService [L1-COPY-EMPTY-036]", async (t) => {
  await t.test("provides accessible region and security advice", () => {
    const svc = new ApiKeysAdviceWcagService();
    const advice = svc.getAdviceProps(0);
    assert.ok(advice);
    assert.equal(advice.role, "region");
    assert.equal(advice["aria-label"], "API Key Security Advice");
    assert.match(advice.headline, /scoped API credentials/);
  });
});
