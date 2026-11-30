import { test } from "node:test";
import assert from "node:assert/strict";
import { ThemeToggleWcagService } from "./theme-toggle-wcag.service.ts";

test("ThemeToggleWcagService [L1-A11Y-SEMANTIC-031]", async (t) => {
  const service = new ThemeToggleWcagService();

  await t.test("confirms WCAG 2.1 AA aria-label and aria-pressed attributes", () => {
    const res = service.validateThemeToggle({
      "aria-label": "Toggle dark theme",
      "aria-pressed": true
    });
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.hasAriaLabel, true);
    assert.equal(res.hasAriaPressed, true);
  });
});
