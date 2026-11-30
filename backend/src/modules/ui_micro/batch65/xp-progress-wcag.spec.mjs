import { test } from "node:test";
import assert from "node:assert/strict";
import { XpProgressWcagService } from "./xp-progress-wcag.service.ts";

test("XpProgressWcagService [L1-UI-MICRO-038]", async (t) => {
  await t.test("asserts progressbar role, valuetext, and reduced-motion override", () => {
    const svc = new XpProgressWcagService();
    const bar = svc.getProgressAria(450, 1000);
    assert.equal(bar.role, "progressbar");
    assert.equal(bar["aria-valuenow"], 450);
    assert.equal(bar["aria-valuetext"], "450 of 1000 XP");
    assert.match(bar.className, /motion-reduce:transition-none/);
  });
});
