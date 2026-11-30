import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiDocsAchievementsA11yService } from './api-docs-achievements-a11y.service.ts';

test('ApiDocsAchievementsA11yService [L1-DOCS-SETUP-036]', async (t) => {
  const service = new ApiDocsAchievementsA11yService();
  const sample = `### Achievements & XP Endpoints
| Endpoint | Method | Description |
|---|---|---|
| /api/achievements | GET | Retrieve user unlocked badges |
| /api/xp | GET | Retrieve user XP progression |`;

  await t.test('verifies WCAG 2.1 AA compliant table structure and endpoints', () => {
    const res = service.verifyEndpointsA11y(sample);
    assert.equal(res.isValid, true);
    assert.equal(res.hasAchievementsEndpoint, true);
    assert.equal(res.hasXpEndpoint, true);
    assert.equal(res.hasAccessibleTableStructure, true);
  });
});
