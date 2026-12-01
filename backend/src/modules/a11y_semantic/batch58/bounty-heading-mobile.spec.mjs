import { test } from "node:test";
import assert from "node:assert/strict";
import { BountyHeadingMobileService } from "./bounty-heading-mobile.service.ts";

test("BountyHeadingMobileService [L1-A11Y-SEMANTIC-014]", async (t) => {
  await t.test("provides semantic h3 tag and responsive typography", () => {
    const svc = new BountyHeadingMobileService();
    const h = svc.formatBountyHeading("b-101", "Refactor GraphQL Endpoint");
    assert.equal(h.tag, "h3");
    assert.equal(h.id, "bounty-title-b-101");
    assert.match(h.className, /text-base sm:text-lg/);
    assert.equal(h.title, "Refactor GraphQL Endpoint");
  });
});
