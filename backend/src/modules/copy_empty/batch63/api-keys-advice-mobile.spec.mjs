import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiKeysAdviceMobileService } from "./api-keys-advice-mobile.service.ts";

test("ApiKeysAdviceMobileService [L1-COPY-EMPTY-016]", async (t) => {
  await t.test("provides responsive stack container and 44px touch button", () => {
    const svc = new ApiKeysAdviceMobileService();
    const advice = svc.getMobileAdvice(0);
    assert.ok(advice);
    assert.match(advice.containerClass, /flex-col/);
    assert.match(advice.buttonClass, /min-h-\[44px\]/);
  });
});
