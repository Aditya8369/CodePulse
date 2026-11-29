import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DiffModeA11yService } from './diff-mode-a11y.service.ts';

test('DiffModeA11yService [L2-RESPONSIVE-MOBILE-035]', async (t) => {
  const service = new DiffModeA11yService();

  await t.test('supplies accessible region role and compliant contrast ratios', () => {
    const res = service.getDiffModeA11y('unified');
    assert.equal(res.role, 'region');
    assert.ok(res.ariaLabel.includes('Unified'));
    assert.ok(res.additionContrastRatio >= 4.5);
    assert.ok(res.deletionContrastRatio >= 4.5);
  });
});
