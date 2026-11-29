import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UsernameTruncateCoreService } from './username-truncate-core.service.ts';

test('UsernameTruncateCoreService [L2-RESPONSIVE-MOBILE-008]', async (t) => {
  const service = new UsernameTruncateCoreService();

  await t.test('truncates strings exceeding 15 characters', () => {
    const res = service.format('verylonggithubdevelopername');
    assert.equal(res.isTruncated, true);
    assert.equal(res.display, 'verylonggithubd…');
    assert.equal(res.tooltip, 'verylonggithubdevelopername');
  });
});
