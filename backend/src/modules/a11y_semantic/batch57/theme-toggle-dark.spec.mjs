import { test } from "node:test";
import assert from "node:assert/strict";
import { ThemeToggleDarkService } from "./theme-toggle-dark.service.ts";

test("ThemeToggleDarkService [L1-A11Y-SEMANTIC-021]", async (t) => {
  const service = new ThemeToggleDarkService();

  await t.test("provides dark mode toggle attributes and classes", () => {
    const props = service.getToggleProps(true);
    assert.equal(props["aria-pressed"], true);
    assert.equal(props["aria-label"], "Switch to light mode");
    assert.ok(props.className.includes("dark:bg-zinc-800"));
  });
});
