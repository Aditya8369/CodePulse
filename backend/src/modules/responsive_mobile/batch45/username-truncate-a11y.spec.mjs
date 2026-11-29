import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UsernameTruncateA11yService } from './username-truncate-a11y.service.ts';

test('UsernameTruncateA11yService [L2-RESPONSIVE-MOBILE-038]', async (t) => {
  const service = new UsernameTruncateA11yService();

  await t.test('ensures truncated username retains full accessibility text', () => {
    const res = service.getAccessibleUsernameProps('very-long-accessible-developer-name');
    assert.equal(res.ariaLabel, 'very-long-accessible-developer-name');
    assert.equal(res.titleTooltip, 'very-long-accessible-developer-name');
    assert.equal(res.hasFullAccessibility, true);
  });
});
