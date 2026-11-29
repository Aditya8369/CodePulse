import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BountyTagsA11yService } from './bounty-tags-a11y.service.ts';

test('BountyTagsA11yService [L2-RESPONSIVE-MOBILE-034]', async (t) => {
  const service = new BountyTagsA11yService();

  await t.test('provides list and listitem semantic roles', () => {
    const res = service.getTagListA11y();
    assert.equal(res.containerRole, 'list');
    assert.equal(res.itemRole, 'listitem');
    assert.equal(res.flexWrapEnabled, true);
  });
});
