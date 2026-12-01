import { test } from "node:test";
import assert from "node:assert/strict";
import { AccordionAriaWcagService } from "./accordion-aria-wcag.service.ts";

test("AccordionAriaWcagService [L1-A11Y-SEMANTIC-036]", async (t) => {
  const service = new AccordionAriaWcagService();

  await t.test("verifies WCAG 2.1 AA aria-controls linkage to panel ID", () => {
    const props = service.getWcagTriggerProps("panel-security-rules", true);
    assert.equal(props.id, "trigger-panel-security-rules");
    assert.equal(props["aria-controls"], "panel-security-rules");
    assert.equal(props["aria-expanded"], true);
    assert.equal(props.isCompliant, true);
  });
});
