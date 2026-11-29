import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BountyTagWrapBaseService } from './bounty-tag-wrap-base.service.ts';

test('BountyTagWrapBaseService [L2-RESPONSIVE-MOBILE-004]', async (t) => {
  const service = new BountyTagWrapBaseService();

  await t.test('provides flex-wrap class name', () => {
    const res = service.getWrappingConfig();
    assert.ok(res.className.includes('flex-wrap'));
    assert.ok(res.className.includes('gap-1.5'));
  });
});
