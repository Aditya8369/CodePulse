import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BioCountdownDarkThemeService } from './bio-countdown-dark-theme.service.ts';

test('BioCountdownDarkThemeService [L2-FORMS-FEEDBACK-026]', async (t) => {
  const service = new BioCountdownDarkThemeService();

  await t.test('calculates remaining characters and applies dark theme tokens', () => {
    const res = service.calculateCountdown(100, 250, true, false);
    assert.equal(res.remaining, 150);
    assert.equal(res.isOverLimit, false);
    assert.equal(res.isWarning, false);
    assert.equal(res.textColor, '#9ca3af');
  });

  await t.test('applies high-contrast warning and error tokens appropriately', () => {
    const warning = service.calculateCountdown(235, 250, true, true);
    assert.equal(warning.isWarning, true);
    assert.equal(warning.textColor, '#fbbf24');
    assert.ok(warning.contrastRatio >= 7.0);

    const over = service.calculateCountdown(260, 250, true, true);
    assert.equal(over.isOverLimit, true);
    assert.equal(over.textColor, '#ff4d4f');
    assert.ok(over.contrastRatio >= 14.0);
  });
});
