import { test } from "node:test";
import assert from "node:assert/strict";
import { AvatarInformativeAltService } from "./avatar-informative-alt.service.ts";

test("AvatarInformativeAltService [L1-A11Y-SEMANTIC-047]", async (t) => {
  const service = new AvatarInformativeAltService();

  await t.test("generates informative alt text using display name", () => {
    const res = service.getAvatarProps("john_doe", "John Doe");
    assert.equal(res.alt, "John Doe's profile avatar");
    assert.equal(res["aria-label"], "John Doe's profile avatar");
  });

  await t.test("falls back to username when display name is missing", () => {
    const res = service.getAvatarProps("alice_dev");
    assert.equal(res.alt, "alice_dev's profile avatar");
  });

  await t.test("falls back to Anonymous Contributor when neither is provided", () => {
    const res = service.getAvatarProps();
    assert.equal(res.alt, "Anonymous Contributor's profile avatar");
  });
});
