import { test } from "node:test";
import assert from "node:assert/strict";
import { MentorshipInboxDarkService } from "./mentorship-inbox-dark.service.ts";

test("MentorshipInboxDarkService [L1-COPY-EMPTY-028]", async (t) => {
  await t.test("provides dark theme classes for empty mentorship inbox", () => {
    const svc = new MentorshipInboxDarkService();
    const s = svc.getDarkInboxState();
    assert.match(s.cardClass, /bg-zinc-900\/60/);
    assert.match(s.ctaButtonClass, /bg-zinc-100/);
  });
});
