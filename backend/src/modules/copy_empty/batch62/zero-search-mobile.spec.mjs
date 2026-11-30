import { test } from "node:test";
import assert from "node:assert/strict";
import { ZeroSearchMobileService } from "./zero-search-mobile.service.ts";

test("ZeroSearchMobileService [L1-COPY-EMPTY-017]", async (t) => {
  await t.test("provides mobile touch friendly clear button dimensions", () => {
    const svc = new ZeroSearchMobileService();
    const tag = svc.getMobileSearchProps("prisma");
    assert.match(tag.clearButtonClass, /min-h-\[32px\]/);
    assert.equal(tag.query, "prisma");
  });
});
