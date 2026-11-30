import { test } from "node:test";
import assert from "node:assert/strict";
import { MentorBadgeLucideService } from "./mentor-badge-lucide.service.ts";

test("MentorBadgeLucideService [L1-UI-MICRO-042]", async (t) => {
  await t.test("replaces deprecated title prop with aria-label and sr-only text", () => {
    const svc = new MentorBadgeLucideService();
    const props = svc.getBadgeProps("Elena");
    assert.equal(props.role, "img");
    assert.equal(props["aria-label"], "Verified Mentor badge for Elena");
    assert.equal(props.srText, "Verified Mentor");
  });
});
