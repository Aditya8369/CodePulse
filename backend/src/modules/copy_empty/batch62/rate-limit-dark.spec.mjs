import { test } from "node:test";
import assert from "node:assert/strict";
import { RateLimitDarkService } from "./rate-limit-dark.service.ts";

test("RateLimitDarkService [L1-COPY-EMPTY-025]", async (t) => {
  await t.test("provides dark theme rate limit notification banner", () => {
    const svc = new RateLimitDarkService();
    const res = svc.getDarkRateLimitBanner(30);
    assert.match(res.bannerClass, /border-amber-500\/30/);
    assert.match(res.message, /in 30s/);
  });
});
