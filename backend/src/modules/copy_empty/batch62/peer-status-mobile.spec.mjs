import { test } from "node:test";
import assert from "node:assert/strict";
import { PeerStatusMobileService } from "./peer-status-mobile.service.ts";

test("PeerStatusMobileService [L1-COPY-EMPTY-019]", async (t) => {
  await t.test("provides touch-friendly mobile peer status indicator", () => {
    const svc = new PeerStatusMobileService();
    const online = svc.getMobileStatusPill("online");
    assert.match(online.pillClass, /touch-manipulation/);
    assert.match(online.dotClass, /bg-emerald-500/);
    assert.equal(online.label, "Online");
  });
});
