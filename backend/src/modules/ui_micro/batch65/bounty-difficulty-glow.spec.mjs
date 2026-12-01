import { test } from "node:test";
import assert from "node:assert/strict";
import { BountyDifficultyGlowService } from "./bounty-difficulty-glow.service.ts";

test("BountyDifficultyGlowService [L1-UI-MICRO-043]", async (t) => {
  await t.test("applies subtle glow and high contrast to hard difficulty pill", () => {
    const svc = new BountyDifficultyGlowService();
    const hard = svc.getDifficultyPillProps("hard");
    assert.match(hard.className, /shadow-\[0_0_12px_rgba\(244,63,94,0\.3\)\]/);
    assert.equal(hard.label, "Hard");
  });
});
