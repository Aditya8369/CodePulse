import { test } from "node:test";
import assert from "node:assert/strict";
import { AccordionAriaService } from "./accordion-aria.service.ts";

test("AccordionAriaService [L1-A11Y-SEMANTIC-006]", async (t) => {
  await t.test("provides aria-controls linking to panel ID and toggle state", () => {
    const svc = new AccordionAriaService();
    const props = svc.getTriggerProps("section-billing", false);
    assert.equal(props.id, "trigger-section-billing");
    assert.equal(props["aria-controls"], "section-billing");
    assert.equal(props["aria-expanded"], false);
  });
});
