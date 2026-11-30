import { test } from "node:test";
import assert from "node:assert/strict";
import { DialogLabelledService } from "./dialog-labelled.service.ts";

test("DialogLabelledService [L1-A11Y-SEMANTIC-003]", async (t) => {
  await t.test("associates dialog with title and description IDs", () => {
    const svc = new DialogLabelledService();
    const props = svc.getDialogProps("confirm-delete");
    assert.equal(props.role, "dialog");
    assert.equal(props["aria-modal"], true);
    assert.equal(props["aria-labelledby"], "confirm-delete-dialog-title");
    assert.equal(props["aria-describedby"], "confirm-delete-dialog-description");
  });
});
