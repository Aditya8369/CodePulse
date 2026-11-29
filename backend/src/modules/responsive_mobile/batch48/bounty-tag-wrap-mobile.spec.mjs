import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BountyTagWrapMobileService } from './bounty-tag-wrap-mobile.service.ts';

test('BountyTagWrapMobileService [L2-RESPONSIVE-MOBILE-014]', async (t) => {
  const service = new BountyTagWrapMobileService();

  await t.test('calculates rows and enables wrap on mobile', () => {
    const res = service.resolveTagWrapping(6, 375);
    assert.equal(res.flexWrap, true);
    assert.equal(res.estimatedRows, 3);
  });
});
