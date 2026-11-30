import { test } from "node:test";
import assert from "node:assert/strict";
import { BookmarksEmptyBaseService } from "./bookmarks-empty-base.service.ts";

test("BookmarksEmptyBaseService [L1-COPY-EMPTY-001]", async (t) => {
  await t.test("provides bookmarks base empty state", () => {
    const svc = new BookmarksEmptyBaseService();
    const res = svc.getBookmarksEmptyState();
    assert.equal(res.heading, "No Bookmarks Yet");
    assert.equal(res.cta, "Explore Repositories");
  });
});
