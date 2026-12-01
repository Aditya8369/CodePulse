import { test } from "node:test";
import assert from "node:assert/strict";
import { NotificationBellTooltipService } from "./notification-bell-tooltip.service.ts";

test("NotificationBellTooltipService [L1-UI-MICRO-041]", async (t) => {
  await t.test("provides accessible tooltip text and aria label", () => {
    const svc = new NotificationBellTooltipService();
    const bell = svc.getBellProps(3);
    assert.equal(bell["aria-label"], "Notifications (3 unread)");
    assert.equal(bell.tooltipText, "3 unread notifications");
  });
});
