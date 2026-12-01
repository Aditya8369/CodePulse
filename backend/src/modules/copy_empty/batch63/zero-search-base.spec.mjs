import { test } from "node:test";
import assert from "node:assert/strict";
import { ZeroSearchBaseService } from "./zero-search-base.service.ts";

test("ZeroSearchBaseService [L1-COPY-EMPTY-007]", async (t) => {
  await t.test("provides formatted empty search details", () => {
    const svc = new ZeroSearchBaseService();
    const res = svc.getEmptySearchDetails("webrtc");
    assert.equal(res.term, "webrtc");
    assert.equal(res.emptyText, 'No matches for "webrtc"');
  });
});
