import { test } from "node:test";
import assert from "node:assert/strict";
import { BookmarksEmptyDarkService } from "./bookmarks-empty-dark.service.ts";

test("BookmarksEmptyDarkService [L1-COPY-EMPTY-021]", async (t) => {
  await t.test("provides dark empty bookmarks state layout classes", () => {
    const svc = new BookmarksEmptyDarkService();
    const b = svc.getDarkBookmarksProps();
    assert.match(b.wrapperClass, /bg-zinc-950\/40/);
    assert.match(b.linkClass, /bg-zinc-100/);
  });
});
