import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiDocsAchievementsMobileService } from "./api-docs-achievements-mobile.service.ts";

test("ApiDocsAchievementsMobileService [L1-DOCS-SETUP-016]", async (t) => {
  const service = new ApiDocsAchievementsMobileService();
  const sample = "### API Endpoints\n- **/api/achievements** (GET): User achievements list\n- **/api/xp** (GET): User XP score";

  await t.test("verifies stacked mobile layout for achievements and XP endpoint docs", () => {
    const res = service.verifyEndpointsMobile(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasAchievementsEndpoint, true);
    assert.equal(res.hasXpEndpoint, true);
    assert.equal(res.isStackedLayout, true);
  });
});
