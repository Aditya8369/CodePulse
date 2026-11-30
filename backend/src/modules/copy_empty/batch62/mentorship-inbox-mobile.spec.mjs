import { test } from "node:test";
import assert from "node:assert/strict";
import { MentorshipInboxMobileService } from "./mentorship-inbox-mobile.service.ts";

test("MentorshipInboxMobileService [L1-COPY-EMPTY-018]", async (t) => {
  await t.test("provides 44px touch button and compact mobile padding", () => {
    const svc = new MentorshipInboxMobileService();
    const res = svc.getMobileInboxProps();
    assert.match(res.buttonClass, /min-h-\[44px\]/);
    assert.match(res.containerClass, /px-4 py-8/);
  });
});
