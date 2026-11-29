import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DropzoneUploadGuardService } from './dropzone-upload-guard.service.ts';

test('DropzoneUploadGuardService [L2-FORMS-FEEDBACK-009]', async (t) => {
  const service = new DropzoneUploadGuardService();

  await t.test('accepts valid images under 2MB', () => {
    const res = service.validateDropFile(1024 * 1024, 'image/png');
    assert.equal(res.accepted, true);
    assert.equal(res.errorMessage, undefined);
  });

  await t.test('rejects oversized files', () => {
    const res = service.validateDropFile(2.5 * 1024 * 1024, 'image/png');
    assert.equal(res.accepted, false);
    assert.equal(res.errorMessage, 'File exceeds 2MB limit');
  });
});
