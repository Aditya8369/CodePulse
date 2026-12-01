import { test } from "node:test";
import assert from "node:assert/strict";
import { GuildRecruitmentBaseService } from "./guild-recruitment-base.service.ts";

test("GuildRecruitmentBaseService [L1-COPY-EMPTY-010]", async (t) => {
  await t.test("returns recruitment configuration for single-member guild", () => {
    const svc = new GuildRecruitmentBaseService();
    const cfg = svc.getRecruitmentConfig(1, "Aether");
    assert.ok(cfg);
    assert.equal(cfg.title, "Recruit for Aether");
    assert.equal(cfg.actionLabel, "Invite Members");
  });
});
