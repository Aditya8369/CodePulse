import { test } from "node:test";
import assert from "node:assert/strict";
import { DialogLabelledDarkService } from "./dialog-labelled-dark.service.ts";

test("DialogLabelledDarkService [L1-A11Y-SEMANTIC-023]", async (t) => {
  const service = new DialogLabelledDarkService();

  await t.test("links dialog content to title and provides dark theme styling", () => {
    const res = service.getDialogDarkProps("wager-confirm");
    assert.equal(res.content["aria-labelledby"], "dialog-title-wager-confirm");
    assert.equal(res.title.id, "dialog-title-wager-confirm");
    assert.ok(res.content.className.includes("dark:bg-zinc-900"));
  });
});
