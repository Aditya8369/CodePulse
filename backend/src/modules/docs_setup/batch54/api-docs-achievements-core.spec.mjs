import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiDocsAchievementsCoreService } from "./api-docs-achievements-core.service.ts";

test("ApiDocsAchievementsCoreService [L1-DOCS-SETUP-006]", async (t) => {
  const service = new ApiDocsAchievementsCoreService();
  const sample = "## User Progression API\n- GET /api/achievements\n- GET /api/xp";

  await t.test("verifies core achievements and XP endpoint docs", () => {
    const res = service.verifyEndpointsCore(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasAchievementsEndpoint, true);
    assert.equal(res.hasXpProgressionEndpoint, true);
  });
});
