import { test } from "node:test";
import assert from "node:assert/strict";
import { AccordionAriaMobileService } from "./accordion-aria-mobile.service.ts";

test("AccordionAriaMobileService [L1-A11Y-SEMANTIC-016]", async (t) => {
  await t.test("provides mobile touch target and explicit aria-controls", () => {
    const svc = new AccordionAriaMobileService();
    const props = svc.getAccordionMobileTriggerProps("section-faq", true);
    assert.equal(props.id, "accordion-trigger-section-faq");
    assert.equal(props["aria-controls"], "section-faq");
    assert.equal(props["aria-expanded"], true);
    assert.match(props.className, /min-h-\[48px\]/);
  });
});
