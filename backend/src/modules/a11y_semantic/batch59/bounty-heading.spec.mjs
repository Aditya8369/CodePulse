import { test } from "node:test";
import assert from "node:assert/strict";
import { BountyHeadingService } from "./bounty-heading.service.ts";

test("BountyHeadingService [L1-A11Y-SEMANTIC-004]", async (t) => {
  await t.test("replaces div with semantic h3 tag", () => {
    const svc = new BountyHeadingService();
    assert.equal(svc.getHeadingTag(), "h3");
    const props = svc.getHeadingProps("b-999");
    assert.equal(props.id, "bounty-card-title-b-999");
    assert.match(props.className, /text-lg font-semibold/);
  });
});
