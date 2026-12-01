import { test } from "node:test";
import assert from "node:assert/strict";
import { ThemeToggleMobileService } from "./theme-toggle-mobile.service.ts";

test("ThemeToggleMobileService [L1-A11Y-SEMANTIC-011]", async (t) => {
  await t.test("provides accessible mobile toggle properties", () => {
    const svc = new ThemeToggleMobileService();
    const dark = svc.getButtonProps(true);
    assert.equal(dark.type, "button");
    assert.equal(dark["aria-pressed"], true);
    assert.equal(dark["aria-label"], "Switch to light theme");
    assert.match(dark.className, /h-11 w-11/);
  });
});
