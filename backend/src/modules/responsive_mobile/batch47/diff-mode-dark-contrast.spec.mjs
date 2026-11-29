import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DiffModeDarkContrastService } from './diff-mode-dark-contrast.service.ts';

test('DiffModeDarkContrastService [L2-RESPONSIVE-MOBILE-025]', async (t) => {
  const service = new DiffModeDarkContrastService();

  await t.test('provides high-contrast diff line tokens', () => {
    const add = service.getDiffLineTokens('addition', true);
    assert.equal(add.textClass, '#ffffff');
    assert.equal(add.bgClass, '#064e3b');
    assert.equal(add.isHighContrast, true);
  });
});
