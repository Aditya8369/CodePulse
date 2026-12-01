import { test } from "node:test";
import assert from "node:assert/strict";
import { ChallengeCountdownPulseService } from "./challenge-countdown-pulse.service.ts";

test("ChallengeCountdownPulseService [L1-UI-MICRO-044]", async (t) => {
  await t.test("applies micro-pulse animation when minutesRemaining <= 60", () => {
    const svc = new ChallengeCountdownPulseService();
    const expiring = svc.getBadgeProps(45);
    assert.equal(expiring.isExpiring, true);
    assert.match(expiring.className, /animate-pulse/);
    assert.match(expiring.className, /text-rose-600/);
    const normal = svc.getBadgeProps(120);
    assert.equal(normal.isExpiring, false);
  });
});
