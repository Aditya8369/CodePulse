import { test } from "node:test";
import assert from "node:assert/strict";
import { AvatarAltDarkService } from "./avatar-alt-dark.service.ts";

test("AvatarAltDarkService [L1-A11Y-SEMANTIC-027]", async (t) => {
  const service = new AvatarAltDarkService();

  await t.test("generates informative alt text with dark theme ring boundary", () => {
    const res = service.getAvatarDarkProps("dipak777");
    assert.equal(res.alt, "dipak777's profile avatar");
    assert.equal(res.isInformative, true);
    assert.ok(res.ringClass.includes("dark:ring-zinc-600"));
  });
});
