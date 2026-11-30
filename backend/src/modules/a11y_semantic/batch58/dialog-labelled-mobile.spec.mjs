import { test } from "node:test";
import assert from "node:assert/strict";
import { DialogLabelledMobileService } from "./dialog-labelled-mobile.service.ts";

test("DialogLabelledMobileService [L1-A11Y-SEMANTIC-013]", async (t) => {
  await t.test("binds dialog to title ID via aria-labelledby and responsive drawer layout", () => {
    const svc = new DialogLabelledMobileService();
    const props = svc.getDialogProps("claim-modal");
    assert.equal(props.role, "dialog");
    assert.equal(props["aria-modal"], true);
    assert.equal(props["aria-labelledby"], "claim-modal-title");
    assert.match(props.className, /fixed inset-x-0 bottom-0/);
  });
});
