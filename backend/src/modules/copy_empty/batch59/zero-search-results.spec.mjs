import { test } from "node:test";
import assert from "node:assert/strict";
import { ZeroSearchResultsService } from "./zero-search-results.service.ts";

test("ZeroSearchResultsService [L1-COPY-EMPTY-047]", async (t) => {
  await t.test("enhances zero search results card with clear tag and query", () => {
    const svc = new ZeroSearchResultsService();
    const res = svc.formatZeroResults("turbopack");
    assert.equal(res.message, 'No repositories found matching "turbopack"');
    assert.equal(res.activeFilterTag, "turbopack");
    assert.equal(res.clearAction, "CLEAR_SEARCH_FILTER");
  });
});
