import { test } from "node:test";
import assert from "node:assert/strict";
import { FeedZeroActivityWcagService } from "./feed-zero-activity-wcag.service.ts";

test("FeedZeroActivityWcagService [L1-COPY-EMPTY-032]", async (t) => {
  await t.test("provides accessible role and action description", () => {
    const svc = new FeedZeroActivityWcagService();
    const filtered = svc.getZeroActivityWcag(true);
    assert.equal(filtered.statusRole, "status");
    assert.match(filtered.buttonAriaLabel, /Reset active activity filters/);
  });
});
