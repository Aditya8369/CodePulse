import { test } from "node:test";
import assert from "node:assert/strict";
import { ApiDocsAchievementsDarkService } from "./api-docs-achievements-dark.service.ts";

test("ApiDocsAchievementsDarkService [L1-DOCS-SETUP-026]", async (t) => {
  const service = new ApiDocsAchievementsDarkService();
  const sample = "### REST Endpoints\n- GET /api/achievements: Returns badge objects\n- GET /api/xp: Returns user experience points";

  await t.test("verifies dark theme endpoints with high contrast badge styling", () => {
    const res = service.verifyEndpointsDark(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasAchievementsEndpoint, true);
    assert.equal(res.hasXpEndpoint, true);
    assert.equal(res.hasHighContrastCallouts, true);
  });
});
