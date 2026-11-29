import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiDocsAchievementsVerifierService } from './api-docs-achievements-verifier.service.ts';

test('ApiDocsAchievementsVerifierService [L1-DOCS-SETUP-046]', async (t) => {
  const service = new ApiDocsAchievementsVerifierService();
  const sample = '### Achievements API\n- GET /api/achievements: Fetch user badges\n- GET /api/xp: Fetch XP progression';

  await t.test('verifies achievements and xp endpoint documentation', () => {
    const res = service.verifyEndpoints(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasAchievementsEndpoint, true);
    assert.equal(res.hasXpEndpoint, true);
  });
});
