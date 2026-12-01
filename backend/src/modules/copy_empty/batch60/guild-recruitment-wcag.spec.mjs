import { test } from "node:test";
import assert from "node:assert/strict";
import { GuildRecruitmentWcagService } from "./guild-recruitment-wcag.service.ts";

test("GuildRecruitmentWcagService [L1-COPY-EMPTY-040]", async (t) => {
  await t.test("asserts accessible region and label", () => {
    const svc = new GuildRecruitmentWcagService();
    const props = svc.getRecruitmentBannerAria("CyberGuard");
    assert.equal(props.role, "region");
    assert.equal(props["aria-label"], "Recruitment announcement for CyberGuard");
    assert.match(props.containerClass, /border-primary\/20/);
  });
});
