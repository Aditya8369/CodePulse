import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UsernameTruncateMobileService } from './username-truncate-mobile.service.ts';

test('UsernameTruncateMobileService [L2-RESPONSIVE-MOBILE-018]', async (t) => {
  const service = new UsernameTruncateMobileService();

  await t.test('clamps to 10 chars on mobile', () => {
    const res = service.truncateForViewport('reallylongusername', 375);
    assert.equal(res.charLimit, 10);
    assert.equal(res.truncated, 'reallylong…');
  });
});
