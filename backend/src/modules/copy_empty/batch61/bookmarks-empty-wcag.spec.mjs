import { test } from "node:test";
import assert from "node:assert/strict";
import { BookmarksEmptyWcagService } from "./bookmarks-empty-wcag.service.ts";

test("BookmarksEmptyWcagService [L1-COPY-EMPTY-031]", async (t) => {
  await t.test("provides accessible bookmarks region and hidden decorative illustration", () => {
    const svc = new BookmarksEmptyWcagService();
    const p = svc.getEmptyBookmarksProps();
    assert.equal(p.containerRole, "region");
    assert.equal(p.illustrationAriaHidden, true);
    assert.equal(p["aria-label"], "Empty bookmarks section");
  });
});
