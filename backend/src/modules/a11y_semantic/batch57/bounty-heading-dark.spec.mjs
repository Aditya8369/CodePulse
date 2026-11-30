import { test } from "node:test";
import assert from "node:assert/strict";
import { BountyHeadingDarkService } from "./bounty-heading-dark.service.ts";

test("BountyHeadingDarkService [L1-A11Y-SEMANTIC-024]", async (t) => {
  const service = new BountyHeadingDarkService();

  await t.test("provides dark theme high contrast semantic h3 heading", () => {
    const props = service.getHeadingDarkProps("Optimized query execution");
    assert.equal(props.tag, "h3");
    assert.equal(props.title, "Optimized query execution");
    assert.ok(props.className.includes("dark:text-zinc-100"));
  });
});
