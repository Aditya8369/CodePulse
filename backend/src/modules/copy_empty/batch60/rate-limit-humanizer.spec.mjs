import { test } from "node:test";
import assert from "node:assert/strict";
import { RateLimitHumanizerService } from "./rate-limit-humanizer.service.ts";

test("RateLimitHumanizerService [L1-COPY-EMPTY-045]", async (t) => {
  await t.test("humanizes seconds and minutes", () => {
    const svc = new RateLimitHumanizerService();
    assert.match(svc.humanize(20), /pause for 20 seconds/);
    assert.match(svc.humanize(120), /wait approximately 2 minutes/);
    assert.match(svc.humanize(0), /all set to try/);
  });
});
