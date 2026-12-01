import { test } from "node:test";
import assert from "node:assert/strict";
import { GuildRecruitmentMobileService } from "./guild-recruitment-mobile.service.ts";

test("GuildRecruitmentMobileService [L1-COPY-EMPTY-020]", async (t) => {
  await t.test("provides responsive stack layout and touch manipulation button", () => {
    const svc = new GuildRecruitmentMobileService();
    const res = svc.getMobileRecruitmentProps("Phoenix");
    assert.match(res.containerClass, /flex-col sm:flex-row/);
    assert.match(res.buttonClass, /touch-manipulation/);
  });
});
