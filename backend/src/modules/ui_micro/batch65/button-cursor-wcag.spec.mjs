import { test } from "node:test";
import assert from "node:assert/strict";
import { ButtonCursorWcagService } from "./button-cursor-wcag.service.ts";

test("ButtonCursorWcagService [L1-UI-MICRO-040]", async (t) => {
  await t.test("asserts aria-disabled and cursor-not-allowed", () => {
    const svc = new ButtonCursorWcagService();
    const disabled = svc.getButtonAria(true);
    assert.equal(disabled["aria-disabled"], true);
    assert.match(disabled.className, /cursor-not-allowed/);
  });
});
