import { test } from "node:test";
import assert from "node:assert/strict";
import { ThemeToggleService } from "./theme-toggle.service.ts";

test("ThemeToggleService [L1-A11Y-SEMANTIC-001]", async (t) => {
  await t.test("manages theme toggle aria attributes", () => {
    const svc = new ThemeToggleService();
    const darkProps = svc.getToggleProps("dark");
    assert.equal(darkProps["aria-pressed"], true);
    assert.equal(darkProps["aria-label"], "Activate light mode");
    const lightProps = svc.getToggleProps("light");
    assert.equal(lightProps["aria-pressed"], false);
    assert.equal(lightProps["aria-label"], "Activate dark mode");
  });
});
