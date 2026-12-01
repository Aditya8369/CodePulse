import { test } from "node:test";
import assert from "node:assert/strict";
import { AchievementGrayscaleAlignService } from "./achievement-grayscale-align.service.ts";

test("AchievementGrayscaleAlignService [L1-UI-MICRO-045]", async (t) => {
  await t.test("normalizes locked card grayscale filter and padlock overlay", () => {
    const svc = new AchievementGrayscaleAlignService();
    const props = svc.getLockedCardProps();
    assert.match(props.cardClass, /grayscale contrast-75/);
    assert.match(props.padlockOverlayClass, /flex items-center justify-center/);
  });
});
