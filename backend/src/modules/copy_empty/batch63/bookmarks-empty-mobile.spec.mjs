import { test } from "node:test";
import assert from "node:assert/strict";
import { BookmarksEmptyMobileService } from "./bookmarks-empty-mobile.service.ts";

test("BookmarksEmptyMobileService [L1-COPY-EMPTY-011]", async (t) => {
  await t.test("provides mobile bookmarks touch action button", () => {
    const svc = new BookmarksEmptyMobileService();
    const b = svc.getMobileBookmarks();
    assert.match(b.buttonClass, /min-h-\[44px\]/);
    assert.equal(b.headline, "No Bookmarks Saved");
  });
});
