import { test } from "node:test";
import assert from "node:assert/strict";
import { PeerStatusDarkService } from "./peer-status-dark.service.ts";

test("PeerStatusDarkService [L1-COPY-EMPTY-029]", async (t) => {
  await t.test("provides dark mode peer status dot classes", () => {
    const svc = new PeerStatusDarkService();
    const online = svc.getStatusDark("online");
    assert.match(online.dotClass, /bg-emerald-400/);
    const offline = svc.getStatusDark("offline");
    assert.match(offline.dotClass, /bg-zinc-500/);
  });
});
