import { test } from "node:test";
import assert from "node:assert/strict";
import { BountyCardSemanticHeadingService } from "./bounty-card-semantic-heading.service.ts";

test("BountyCardSemanticHeadingService [L1-A11Y-SEMANTIC-044]", async (t) => {
  const service = new BountyCardSemanticHeadingService();

  await t.test("ensures card header uses semantic h3 tag for landmark navigation", () => {
    const props = service.getHeadingProps("Fix memory leak in websocket server");
    assert.equal(props.tag, "h3");
    assert.equal(props.title, "Fix memory leak in websocket server");
    assert.ok(props.className.includes("font-semibold"));
  });
});
