import { test } from "node:test";
import assert from "node:assert/strict";
import { SwitchFocusRingService } from "./switch-focus-ring.service.ts";

test("SwitchFocusRingService [L1-UI-MICRO-047]", async (t) => {
  await t.test("provides high visibility keyboard focus ring for switch components", () => {
    const svc = new SwitchFocusRingService();
    assert.match(svc.getFocusRingClasses(), /focus-visible:ring-2/);
    assert.match(svc.getFocusRingClasses(), /focus-visible:ring-offset-2/);
  });
});
