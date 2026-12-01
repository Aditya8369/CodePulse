import { test } from "node:test";
import assert from "node:assert/strict";
import { FeedZeroActivityMobileService } from "./feed-zero-activity-mobile.service.ts";

test("FeedZeroActivityMobileService [L1-COPY-EMPTY-012]", async (t) => {
  await t.test("provides mobile touch action button and empty feed message", () => {
    const svc = new FeedZeroActivityMobileService();
    const s = svc.getMobileFeedState(true);
    assert.match(s.buttonClass, /touch-manipulation/);
    assert.match(s.message, /No events found/);
  });
});
