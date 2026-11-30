import { test } from "node:test";
import assert from "node:assert/strict";
import { TabsNavWcagService } from "./tabs-nav-wcag.service.ts";

test("TabsNavWcagService [L1-A11Y-SEMANTIC-035]", async (t) => {
  const service = new TabsNavWcagService();

  await t.test("validates horizontal tablist semantics and compliance", () => {
    const res = service.validateTabsWcag({ role: "tablist", "aria-orientation": "horizontal" });
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res["aria-orientation"], "horizontal");
  });
});
