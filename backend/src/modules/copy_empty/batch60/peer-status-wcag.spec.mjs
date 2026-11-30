import { test } from "node:test";
import assert from "node:assert/strict";
import { PeerStatusWcagService } from "./peer-status-wcag.service.ts";

test("PeerStatusWcagService [L1-COPY-EMPTY-039]", async (t) => {
  await t.test("asserts WCAG high-contrast peer status dot colors", () => {
    const svc = new PeerStatusWcagService();
    const online = svc.getAccessibleStatus("online");
    assert.equal(online.role, "status");
    assert.match(online.dotClass, /bg-emerald-600/);
    const offline = svc.getAccessibleStatus("offline");
    assert.match(offline.dotClass, /bg-slate-500/);
  });
});
