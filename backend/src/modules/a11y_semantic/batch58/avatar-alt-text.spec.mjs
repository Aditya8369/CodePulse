import { test } from "node:test";
import assert from "node:assert/strict";
import { AvatarAltTextService } from "./avatar-alt-text.service.ts";

test("AvatarAltTextService [L1-A11Y-SEMANTIC-007]", async (t) => {
  await t.test("generates informative alt text for username", () => {
    const svc = new AvatarAltTextService();
    assert.equal(svc.getAvatarAlt("alice"), "Profile photo of alice");
    assert.equal(svc.getAvatarAlt(""), "User profile avatar");
    assert.equal(svc.getAvatarAlt(undefined), "User profile avatar");
  });
});
