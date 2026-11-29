import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UsernameTruncateDarkContrastService } from './username-truncate-dark-contrast.service.ts';

test('UsernameTruncateDarkContrastService [L2-RESPONSIVE-MOBILE-028]', async (t) => {
  const service = new UsernameTruncateDarkContrastService();

  await t.test('truncates username with high-contrast colors', () => {
    const res = service.formatUsername('superlonggithubusername', true);
    assert.equal(res.formattedUsername, 'superlonggit…');
    assert.equal(res.textColor, '#ffffff');
    assert.equal(res.tooltipBg, '#000000');
  });
});
