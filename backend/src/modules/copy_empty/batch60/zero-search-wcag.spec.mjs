import { test } from "node:test";
import assert from "node:assert/strict";
import { ZeroSearchWcagService } from "./zero-search-wcag.service.ts";

test("ZeroSearchWcagService [L1-COPY-EMPTY-037]", async (t) => {
  await t.test("asserts accessible filter removal button", () => {
    const svc = new ZeroSearchWcagService();
    const btn = svc.getClearButtonProps("react");
    assert.equal(btn.type, "button");
    assert.equal(btn["aria-label"], "Remove filter: react");
    assert.match(btn.className, /focus-visible:ring-2/);
  });
});
