import { test } from "node:test";
import assert from "node:assert/strict";
import { TabsKeyboardNavService } from "./tabs-keyboard-nav.service.ts";

test("TabsKeyboardNavService [L1-A11Y-SEMANTIC-045]", async (t) => {
  const service = new TabsKeyboardNavService();

  await t.test("provides tablist semantics and horizontal orientation", () => {
    const props = service.getTabsListProps("horizontal");
    assert.equal(props.role, "tablist");
    assert.equal(props["aria-orientation"], "horizontal");
  });

  await t.test("calculates roving tabindex forward and wrap-around", () => {
    assert.equal(service.getNextTabIndex(0, 3, "next"), 1);
    assert.equal(service.getNextTabIndex(2, 3, "next"), 0);
  });

  await t.test("calculates roving tabindex backward and wrap-around", () => {
    assert.equal(service.getNextTabIndex(1, 3, "prev"), 0);
    assert.equal(service.getNextTabIndex(0, 3, "prev"), 2);
  });
});
