import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UsernameTruncateTooltipService } from './username-truncate-tooltip.service.ts';

test('UsernameTruncateTooltipService [L2-RESPONSIVE-MOBILE-058]', async (t) => {
  const service = new UsernameTruncateTooltipService();

  await t.test('truncates lengthy usernames and provides tooltip', () => {
    const res = service.formatUsername('super-very-long-github-developer-name', 14);
    assert.equal(res.isTruncated, true);
    assert.equal(res.displayUsername, 'super-very-lon…');
    assert.equal(res.tooltipText, 'super-very-long-github-developer-name');
    assert.ok(res.cssClass.includes('truncate'));
  });

  await t.test('preserves short usernames without ellipsis', () => {
    const res = service.formatUsername('octocat', 14);
    assert.equal(res.isTruncated, false);
    assert.equal(res.displayUsername, 'octocat');
  });
});
