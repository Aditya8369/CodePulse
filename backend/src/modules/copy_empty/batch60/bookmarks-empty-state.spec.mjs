import { test } from "node:test";
import assert from "node:assert/strict";
import { BookmarksEmptyStateService } from "./bookmarks-empty-state.service.ts";

test("BookmarksEmptyStateService [L1-COPY-EMPTY-041]", async (t) => {
  await t.test("provides bookmarks empty state information", () => {
    const svc = new BookmarksEmptyStateService();
    const res = svc.getEmptyBookmarks();
    assert.equal(res.headline, "No bookmarked repositories");
    assert.equal(res.actionText, "Explore Repositories");
  });
});
