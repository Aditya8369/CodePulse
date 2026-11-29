import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SubmitFabConverterService } from './submit-fab-converter.service.ts';

test('SubmitFabConverterService [L2-RESPONSIVE-MOBILE-009]', async (t) => {
  const service = new SubmitFabConverterService();

  await t.test('converts to FAB icon button on mobile', () => {
    const res = service.getButtonType(375);
    assert.equal(res.type, 'floating-action-button');
    assert.equal(res.iconOnly, true);
  });
});
