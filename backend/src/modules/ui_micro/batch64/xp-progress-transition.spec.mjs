import { test } from "node:test";
import assert from "node:assert/strict";
import { XpProgressTransitionService } from "./xp-progress-transition.service.ts";

test("XpProgressTransitionService [L1-UI-MICRO-048]", async (t) => {
  await t.test("provides smooth transition class and width clamping", () => {
    const svc = new XpProgressTransitionService();
    assert.match(svc.getProgressClasses(), /transition-all duration-500/);
    assert.equal(svc.getProgressWidth(250, 500), "50%");
  });
});
