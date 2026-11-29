import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BountyTechPillsWrapService } from './bounty-tech-pills-wrap.service.ts';

test('BountyTechPillsWrapService [L2-RESPONSIVE-MOBILE-054]', async (t) => {
  const service = new BountyTechPillsWrapService();
  const tags = ['TypeScript', 'Next.js', 'PostgreSQL', 'Docker', 'Redis', 'GraphQL'];

  await t.test('wraps tags and limits visible on mobile with count overflow', () => {
    const mobile = service.getContainerLayout(tags, 375);
    assert.equal(mobile.visibleTags.length, 3);
    assert.equal(mobile.hiddenCount, 3);
    assert.ok(mobile.containerClass.includes('flex-wrap'));
  });

  await t.test('shows all tags on wide displays', () => {
    const desktop = service.getContainerLayout(tags, 1024);
    assert.equal(desktop.visibleTags.length, 6);
    assert.equal(desktop.hiddenCount, 0);
  });
});
