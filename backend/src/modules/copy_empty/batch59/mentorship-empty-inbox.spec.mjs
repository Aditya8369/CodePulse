import { test } from "node:test";
import assert from "node:assert/strict";
import { MentorshipEmptyInboxService } from "./mentorship-empty-inbox.service.ts";

test("MentorshipEmptyInboxService [L1-COPY-EMPTY-048]", async (t) => {
  await t.test("provides friendly copy and call to action for empty mentorship inbox", () => {
    const svc = new MentorshipEmptyInboxService();
    const empty = svc.getEmptyState();
    assert.equal(empty.headline, "No pending mentorship requests");
    assert.match(empty.subtext, /Connect with senior engineers/);
    assert.equal(empty.actionLabel, "Find a Mentor");
  });
});
