import { test } from "node:test";
import assert from "node:assert/strict";
import { DialogAriaLabelledbyService } from "./dialog-aria-labelledby.service.ts";

test("DialogAriaLabelledbyService [L1-A11Y-SEMANTIC-043]", async (t) => {
  const service = new DialogAriaLabelledbyService();

  await t.test("links dialog content to dialog title via aria-labelledby", () => {
    const res = service.getDialogProps("claim-bounty");
    assert.equal(res.contentProps["aria-labelledby"], "claim-bounty-title");
    assert.equal(res.titleProps.id, "claim-bounty-title");
    assert.equal(res.contentProps.role, "dialog");
    assert.equal(res.contentProps["aria-modal"], true);
  });

  await t.test("includes optional aria-describedby when provided", () => {
    const res = service.getDialogProps("claim-bounty", "bounty-desc");
    assert.equal(res.contentProps["aria-describedby"], "bounty-desc");
  });
});
