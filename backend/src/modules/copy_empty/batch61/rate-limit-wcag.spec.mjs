import { test } from "node:test";
import assert from "node:assert/strict";
import { RateLimitWcagService } from "./rate-limit-wcag.service.ts";

test("RateLimitWcagService [L1-COPY-EMPTY-035]", async (t) => {
  await t.test("provides accessible alert attributes and message", () => {
    const svc = new RateLimitWcagService();
    const alert = svc.getRateLimitAlert(45);
    assert.equal(alert.role, "alert");
    assert.equal(alert["aria-live"], "polite");
    assert.equal(alert.retrySeconds, 45);
  });
});
