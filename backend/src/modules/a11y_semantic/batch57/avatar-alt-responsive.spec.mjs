import { test } from "node:test";
import assert from "node:assert/strict";
import { AvatarAltResponsiveService } from "./avatar-alt-responsive.service.ts";

test("AvatarAltResponsiveService [L1-A11Y-SEMANTIC-017]", async (t) => {
  const service = new AvatarAltResponsiveService();

  await t.test("provides responsive avatar size classes and informative alt text", () => {
    const res = service.getResponsiveAvatarProps("contributor_one");
    assert.equal(res.alt, "contributor_one's profile avatar");
    assert.ok(res.sizeClass.includes("sm:h-10"));
    assert.ok(res.sizeClass.includes("h-8"));
  });
});
