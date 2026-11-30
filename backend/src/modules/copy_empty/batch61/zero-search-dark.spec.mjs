import { test } from "node:test";
import assert from "node:assert/strict";
import { ZeroSearchDarkService } from "./zero-search-dark.service.ts";

test("ZeroSearchDarkService [L1-COPY-EMPTY-027]", async (t) => {
  await t.test("provides dark theme styling for zero search result badge", () => {
    const svc = new ZeroSearchDarkService();
    const res = svc.getDarkSearchState("graphql");
    assert.equal(res.query, "graphql");
    assert.match(res.badgeClass, /bg-zinc-800/);
  });
});
