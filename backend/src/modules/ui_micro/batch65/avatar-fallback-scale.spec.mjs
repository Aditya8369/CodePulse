import { test } from "node:test";
import assert from "node:assert/strict";
import { AvatarFallbackScaleService } from "./avatar-fallback-scale.service.ts";

test("AvatarFallbackScaleService [L1-UI-MICRO-046]", async (t) => {
  await t.test("scales fallback font size down on small 24px avatars", () => {
    const svc = new AvatarFallbackScaleService();
    assert.match(svc.getFallbackClasses(24), /text-\[10px\]/);
    assert.match(svc.getFallbackClasses(32), /text-xs/);
    assert.match(svc.getFallbackClasses(48), /text-base/);
  });
});
