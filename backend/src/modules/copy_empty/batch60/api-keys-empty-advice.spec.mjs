import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiKeysEmptyAdviceService } from "./api-keys-empty-advice.service.ts";

test("ApiKeysEmptyAdviceService [L1-COPY-EMPTY-046]", async (t) => {
  await t.test("displays advice when 0 keys exist", () => {
    const svc = new ApiKeysEmptyAdviceService();
    const advice = svc.getAdvice(0);
    assert.ok(advice);
    assert.equal(advice.title, "No Active API Keys Configured");
    assert.equal(advice.actionText, "Generate API Key");
  });

  await t.test("returns null when keys exist", () => {
    const svc = new ApiKeysEmptyAdviceService();
    assert.equal(svc.getAdvice(3), null);
  });
});
