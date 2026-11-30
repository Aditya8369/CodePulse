import { test } from "node:test";
import assert from "node:assert/strict";
import { GuildRecruitmentDarkService } from "./guild-recruitment-dark.service.ts";

test("GuildRecruitmentDarkService [L1-COPY-EMPTY-030]", async (t) => {
  await t.test("provides high contrast dark theme styling for guild banner", () => {
    const svc = new GuildRecruitmentDarkService();
    const banner = svc.getDarkBannerProps("OmniCore");
    assert.equal(banner.title, "Assemble your crew in OmniCore");
    assert.match(banner.className, /border-zinc-800/);
    assert.match(banner.buttonClass, /bg-emerald-500/);
  });
});
