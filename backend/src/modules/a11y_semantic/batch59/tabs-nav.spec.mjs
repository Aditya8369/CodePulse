import { test } from "node:test";
import assert from "node:assert/strict";
import { TabsNavService } from "./tabs-nav.service.ts";

test("TabsNavService [L1-A11Y-SEMANTIC-005]", async (t) => {
  await t.test("handles keyboard navigation between tabs", () => {
    const svc = new TabsNavService();
    assert.equal(svc.handleKeyDown("ArrowRight", 0, 4), 1);
    assert.equal(svc.handleKeyDown("ArrowRight", 3, 4), 0);
    assert.equal(svc.handleKeyDown("ArrowLeft", 0, 4), 3);
    assert.equal(svc.handleKeyDown("Space", 1, 4), 1);
  });

  await t.test("provides tablist container properties", () => {
    const svc = new TabsNavService();
    const list = svc.getListProps("horizontal");
    assert.equal(list.role, "tablist");
    assert.equal(list["aria-orientation"], "horizontal");
  });
});
