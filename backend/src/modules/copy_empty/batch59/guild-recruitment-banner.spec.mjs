import { test } from "node:test";
import assert from "node:assert/strict";
import { GuildRecruitmentBannerService } from "./guild-recruitment-banner.service.ts";

test("GuildRecruitmentBannerService [L1-COPY-EMPTY-050]", async (t) => {
  await t.test("displays banner for single member guild", () => {
    const svc = new GuildRecruitmentBannerService();
    const banner = svc.getBannerConfig(1, "Vanguard");
    assert.ok(banner);
    assert.match(banner.title, /Welcome to Vanguard/);
    assert.equal(banner.ctaText, "Invite Teammates");
  });

  await t.test("hides banner when guild has multiple members", () => {
    const svc = new GuildRecruitmentBannerService();
    assert.equal(svc.getBannerConfig(5, "Vanguard"), null);
  });
});
