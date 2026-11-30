import { test } from "node:test";
import assert from "node:assert/strict";
import { PeerStatusIndicatorService } from "./peer-status-indicator.service.ts";

test("PeerStatusIndicatorService [L1-COPY-EMPTY-049]", async (t) => {
  await t.test("standardizes status indicator styling", () => {
    const svc = new PeerStatusIndicatorService();
    const offline = svc.getStatusProps("offline");
    assert.equal(offline.label, "Offline");
    assert.match(offline.dotClass, /bg-slate-400/);
    const online = svc.getStatusProps("online");
    assert.equal(online.label, "Online");
    assert.match(online.dotClass, /bg-emerald-500/);
  });
});
