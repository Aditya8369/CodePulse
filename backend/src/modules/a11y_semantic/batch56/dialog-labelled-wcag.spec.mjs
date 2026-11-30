import { test } from "node:test";
import assert from "node:assert/strict";
import { DialogLabelledWcagService } from "./dialog-labelled-wcag.service.ts";

test("DialogLabelledWcagService [L1-A11Y-SEMANTIC-033]", async (t) => {
  const service = new DialogLabelledWcagService();

  await t.test("asserts dialog aria-labelledby matches DialogTitle id", () => {
    const res = service.validateDialogA11y("modal-stake-title", "modal-stake-title");
    assert.equal(res.isWcagCompliant, true);
    assert.equal(res.titleIdMatches, true);
  });

  await t.test("fails compliance when IDs mismatch", () => {
    const res = service.validateDialogA11y("modal-title", "other-title");
    assert.equal(res.isWcagCompliant, false);
  });
});
