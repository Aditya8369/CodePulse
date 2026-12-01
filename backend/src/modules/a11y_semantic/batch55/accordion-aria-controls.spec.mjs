import { test } from "node:test";
import assert from "node:assert/strict";
import { AccordionAriaControlsService } from "./accordion-aria-controls.service.ts";

test("AccordionAriaControlsService [L1-A11Y-SEMANTIC-046]", async (t) => {
  const service = new AccordionAriaControlsService();

  await t.test("generates explicit aria-controls matching panel ID", () => {
    const props = service.getTriggerProps("faq-1", false);
    assert.equal(props.id, "accordion-trigger-faq-1");
    assert.equal(props["aria-controls"], "accordion-panel-faq-1");
    assert.equal(props["aria-expanded"], false);
  });

  await t.test("reflects expanded state", () => {
    const props = service.getTriggerProps("faq-2", true);
    assert.equal(props["aria-expanded"], true);
  });
});
