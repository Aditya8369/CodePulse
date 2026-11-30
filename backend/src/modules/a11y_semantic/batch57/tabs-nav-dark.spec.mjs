import { test } from "node:test";
import assert from "node:assert/strict";
import { TabsNavDarkService } from "./tabs-nav-dark.service.ts";

test("TabsNavDarkService [L1-A11Y-SEMANTIC-025]", async (t) => {
  const service = new TabsNavDarkService();

  await t.test("provides dark theme styling and orientation", () => {
    const props = service.getTabsDarkProps();
    assert.equal(props.role, "tablist");
    assert.equal(props["aria-orientation"], "horizontal");
    assert.ok(props.activeClass.includes("dark:bg-zinc-800"));
  });
});
