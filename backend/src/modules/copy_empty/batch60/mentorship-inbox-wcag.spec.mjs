import { test } from "node:test";
import assert from "node:assert/strict";
import { MentorshipInboxWcagService } from "./mentorship-inbox-wcag.service.ts";

test("MentorshipInboxWcagService [L1-COPY-EMPTY-038]", async (t) => {
  await t.test("asserts WCAG accessible button and heading standards", () => {
    const svc = new MentorshipInboxWcagService();
    const props = svc.getWcagState();
    assert.equal(props.headingRole, "heading");
    assert.equal(props.ariaLevel, 3);
    assert.match(props.contrastButtonClass, /focus-visible:ring-2/);
  });
});
