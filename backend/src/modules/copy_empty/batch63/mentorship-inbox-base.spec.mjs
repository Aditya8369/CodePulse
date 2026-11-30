import { test } from "node:test";
import assert from "node:assert/strict";
import { MentorshipInboxBaseService } from "./mentorship-inbox-base.service.ts";

test("MentorshipInboxBaseService [L1-COPY-EMPTY-008]", async (t) => {
  await t.test("provides base empty state for mentorship inbox", () => {
    const svc = new MentorshipInboxBaseService();
    const state = svc.getInboxEmptyState();
    assert.equal(state.title, "Your mentorship inbox is empty");
    assert.equal(state.action, "EXPLORE_COMMUNITY");
  });
});
