import { test } from "node:test";
import assert from "node:assert/strict";
import { FeedZeroActivityDarkService } from "./feed-zero-activity-dark.service.ts";

test("FeedZeroActivityDarkService [L1-COPY-EMPTY-022]", async (t) => {
  await t.test("provides dark dashed placeholder for empty activity feed", () => {
    const svc = new FeedZeroActivityDarkService();
    const p = svc.getDarkPlaceholder(true);
    assert.match(p.boxClass, /border-dashed border-zinc-800/);
    assert.equal(p.showReset, true);
  });
});
