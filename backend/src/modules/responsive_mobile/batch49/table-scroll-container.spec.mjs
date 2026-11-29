import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TableScrollContainerService } from './table-scroll-container.service.ts';

test('TableScrollContainerService [L2-RESPONSIVE-MOBILE-002]', async (t) => {
  const service = new TableScrollContainerService();

  await t.test('provides overflow-x-auto container', () => {
    const res = service.getContainerStyles();
    assert.ok(res.containerClass.includes('overflow-x-auto'));
  });
});
