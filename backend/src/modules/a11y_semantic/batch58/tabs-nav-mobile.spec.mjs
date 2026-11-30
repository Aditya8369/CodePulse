import { test } from "node:test";
import assert from "node:assert/strict";
import { TabsNavMobileService } from "./tabs-nav-mobile.service.ts";

test("TabsNavMobileService [L1-A11Y-SEMANTIC-015]", async (t) => {
  await t.test("cycles tab index using keyboard arrows", () => {
    const svc = new TabsNavMobileService();
    assert.equal(svc.getNextTabIndex(0, "ArrowRight", 3), 1);
    assert.equal(svc.getNextTabIndex(2, "ArrowRight", 3), 0);
    assert.equal(svc.getNextTabIndex(0, "ArrowLeft", 3), 2);
  });

  await t.test("provides accessible mobile tab properties", () => {
    const svc = new TabsNavMobileService();
    const tab = { id: "stats", label: "Statistics" };
    const active = svc.getTabProps(tab, true);
    assert.equal(active.role, "tab");
    assert.equal(active["aria-selected"], true);
    assert.equal(active.tabIndex, 0);
    assert.equal(active["aria-controls"], "panel-stats");
    assert.match(active.className, /touch-manipulation/);
  });
});
