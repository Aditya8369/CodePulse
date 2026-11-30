import { test } from "node:test";
import assert from "node:assert/strict";
import { BountyHeadingWcagService } from "./bounty-heading-wcag.service.ts";

test("BountyHeadingWcagService [L1-A11Y-SEMANTIC-034]", async (t) => {
  const service = new BountyHeadingWcagService();

  await t.test("provides semantic h3 tag for WCAG 2.1 AA landmark navigation", () => {
    const props = service.getBountyHeadingProps();
    assert.equal(props.headingTag, "h3");
    assert.equal(props.isSemantic, true);
  });
});
