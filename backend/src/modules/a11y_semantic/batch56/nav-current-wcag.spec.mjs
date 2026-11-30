import { test } from "node:test";
import assert from "node:assert/strict";
import { NavCurrentWcagService } from "./nav-current-wcag.service.ts";

test("NavCurrentWcagService [L1-A11Y-SEMANTIC-032]", async (t) => {
  const service = new NavCurrentWcagService();

  await t.test("validates semantic nav wrapper and aria-current=page", () => {
    const res = service.validateNavigationItem("nav", "page");
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.isSemanticNav, true);
    assert.equal(res.hasAriaCurrentPage, true);
  });
});
