import { test } from "node:test";
import assert from "node:assert/strict";
import { AvatarInformativeWcagService } from "./avatar-informative-wcag.service.ts";

test("AvatarInformativeWcagService [L1-A11Y-SEMANTIC-037]", async (t) => {
  const service = new AvatarInformativeWcagService();

  await t.test("approves informative alt text without redundant terms", () => {
    const res = service.validateAvatarAlt("Alice Developer's profile avatar");
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.hasInformativeAlt, true);
    assert.equal(res.avoidsRedundantTerms, true);
  });

  await t.test("rejects generic or redundant alt texts", () => {
    assert.equal(service.validateAvatarAlt("User").isWcagCompliant, false);
    assert.equal(service.validateAvatarAlt("image of avatar").isWcagCompliant, false);
  });
});
