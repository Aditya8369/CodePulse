import { test } from "node:test";
import assert from "node:assert/strict";
import { AccordionAriaDarkService } from "./accordion-aria-dark.service.ts";

test("AccordionAriaDarkService [L1-A11Y-SEMANTIC-026]", async (t) => {
  const service = new AccordionAriaDarkService();

  await t.test("provides dark mode styling and aria-controls attributes", () => {
    const props = service.getAccordionDarkTriggerProps("panel-faq", false);
    assert.equal(props.id, "trigger-panel-faq");
    assert.equal(props["aria-controls"], "panel-faq");
    assert.equal(props["aria-expanded"], false);
    assert.ok(props.darkClass.includes("dark:text-zinc-100"));
  });
});
