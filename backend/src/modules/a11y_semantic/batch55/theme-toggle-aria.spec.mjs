import { test } from "node:test";
import assert from "node:assert/strict";
import { ThemeToggleAriaService } from "./theme-toggle-aria.service.ts";

test("ThemeToggleAriaService [L1-A11Y-SEMANTIC-041]", async (t) => {
  const service = new ThemeToggleAriaService();

  await t.test("sets aria-pressed and label for dark theme", () => {
    const dark = service.getThemeToggleProps(true);
    assert.equal(dark["aria-pressed"], true);
    assert.equal(dark["aria-label"], "Switch to light theme");
  });

  await t.test("sets aria-pressed and label for light theme", () => {
    const light = service.getThemeToggleProps(false);
    assert.equal(light["aria-pressed"], false);
    assert.equal(light["aria-label"], "Switch to dark theme");
  });
});
