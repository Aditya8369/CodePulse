import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DropzoneMobilePrecheckService } from './dropzone-mobile-precheck.service.ts';

test('DropzoneMobilePrecheckService [L2-FORMS-FEEDBACK-019]', async (t) => {
  const service = new DropzoneMobilePrecheckService();

  await t.test('enforces 2MB size limit and valid mime types', () => {
    const valid = service.handleFileInput(1.5 * 1024 * 1024, 'image/png', 375);
    assert.equal(valid.isValid, true);
    assert.equal(valid.triggerNativeFilePicker, true);
    assert.equal(valid.minTouchTargetSizePx, 48);

    const oversized = service.handleFileInput(3 * 1024 * 1024, 'image/png', 375);
    assert.equal(oversized.isValid, false);
    assert.equal(oversized.error, 'File exceeds maximum 2MB size limit.');
  });

  await t.test('disables desktop drag-drop on mobile in favor of native picker', () => {
    const mobile = service.handleFileInput(1000, 'image/jpeg', 400);
    assert.equal(mobile.allowDragDrop, false);
    assert.equal(mobile.triggerNativeFilePicker, true);

    const desktop = service.handleFileInput(1000, 'image/jpeg', 1200);
    assert.equal(desktop.allowDragDrop, true);
    assert.equal(desktop.triggerNativeFilePicker, false);
  });
});
