import { test } from "node:test";
import assert from "node:assert/strict";
import { FeedZeroActivityBaseService } from "./feed-zero-activity-base.service.ts";

test("FeedZeroActivityBaseService [L1-COPY-EMPTY-002]", async (t) => {
  await t.test("provides contextual placeholder state", () => {
    const svc = new FeedZeroActivityBaseService();
    assert.equal(svc.getPlaceholderState(true).action, "RESET_FILTERS");
    assert.equal(svc.getPlaceholderState(false).action, "EXPLORE_PEOPLE");
  });
});
