import { test } from "node:test";
import assert from "node:assert/strict";
import { FeedZeroActivityService } from "./feed-zero-activity.service.ts";

test("FeedZeroActivityService [L1-COPY-EMPTY-042]", async (t) => {
  await t.test("adapts copy based on active filters", () => {
    const svc = new FeedZeroActivityService();
    const filtered = svc.getZeroActivityFeed(true);
    assert.equal(filtered.showResetButton, true);
    assert.match(filtered.headline, /matching current filters/);
    const unfiltered = svc.getZeroActivityFeed(false);
    assert.equal(unfiltered.showResetButton, false);
    assert.match(unfiltered.headline, /feed is quiet/);
  });
});
