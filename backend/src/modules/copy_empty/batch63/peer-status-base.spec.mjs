import { test } from "node:test";
import assert from "node:assert/strict";
import { PeerStatusBaseService } from "./peer-status-base.service.ts";

test("PeerStatusBaseService [L1-COPY-EMPTY-009]", async (t) => {
  await t.test("provides status descriptors for online and offline", () => {
    const svc = new PeerStatusBaseService();
    assert.equal(svc.getStatusDescriptor(true).label, "Active Now");
    assert.equal(svc.getStatusDescriptor(false).label, "Offline");
  });
});
