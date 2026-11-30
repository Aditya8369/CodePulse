import { test } from "node:test";
import assert from "node:assert/strict";
import { RateLimitMobileService } from "./rate-limit-mobile.service.ts";

test("RateLimitMobileService [L1-COPY-EMPTY-015]", async (t) => {
  await t.test("provides mobile responsive rate limit notice formatting", () => {
    const svc = new RateLimitMobileService();
    const notice = svc.getMobileRateLimitNotice(15);
    assert.match(notice.boxClass, /text-xs sm:text-sm/);
    assert.equal(notice.text, "Rate limited. Retry in 15s");
  });
});
