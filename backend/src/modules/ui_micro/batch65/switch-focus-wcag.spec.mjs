import { test } from "node:test";
import assert from "node:assert/strict";
import { SwitchFocusWcagService } from "./switch-focus-wcag.service.ts";

test("SwitchFocusWcagService [L1-UI-MICRO-037]", async (t) => {
  await t.test("asserts high-visibility focus ring contrast tokens", () => {
    const svc = new SwitchFocusWcagService();
    const props = svc.getSwitchFocusProps();
    assert.match(props.className, /focus-visible:ring-2 focus-visible:ring-primary/);
  });
});
