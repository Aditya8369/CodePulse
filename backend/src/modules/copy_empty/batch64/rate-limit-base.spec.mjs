import { test } from "node:test";
import assert from "node:assert/strict";
import { RateLimitBaseService } from "./rate-limit-base.service.ts";

test("RateLimitBaseService [L1-COPY-EMPTY-005]", async (t) => {
  await t.test("formats rate limit message correctly", () => {
    const svc = new RateLimitBaseService();
    assert.equal(svc.formatRateLimitMessage(1), "Rate limit exceeded. Please wait 1 second before retrying.");
    assert.equal(svc.formatRateLimitMessage(30), "Rate limit exceeded. Please wait 30 seconds before retrying.");
  });
});
