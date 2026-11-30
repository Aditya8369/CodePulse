import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiKeysAdviceBaseService } from "./api-keys-advice-base.service.ts";

test("ApiKeysAdviceBaseService [L1-COPY-EMPTY-006]", async (t) => {
  await t.test("provides base advice when no API keys exist", () => {
    const svc = new ApiKeysAdviceBaseService();
    const adv = svc.getAdvice(0);
    assert.ok(adv);
    assert.equal(adv.headline, "Security Recommendation: Scoped API Access");
    assert.equal(adv.action, "CREATE_API_KEY");
  });
});
