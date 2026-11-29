import test from 'node:test';
import assert from 'node:assert/strict';
import { AvatarUploadPrecheckService } from './avatar-upload-precheck.service.ts';

test('AvatarUploadPrecheckService [L2-FORMS-FEEDBACK-059]', async (t) => {
  const service = new AvatarUploadPrecheckService();

  await t.test('accepts valid images under 2MB', () => {
    const valid = service.validateFile({ name: 'avatar.png', size: 1024 * 500, type: 'image/png' });
    assert.equal(valid.isValid, true);
  });

  await t.test('rejects files larger than 2MB or invalid MIME types', () => {
    const oversized = service.validateFile({ name: 'huge.jpg', size: 3 * 1024 * 1024, type: 'image/jpeg' });
    assert.equal(oversized.isValid, false);
    assert.ok(oversized.error?.includes('exceeds the 2MB limit'));

    const invalidType = service.validateFile({ name: 'file.pdf', size: 1000, type: 'application/pdf' });
    assert.equal(invalidType.isValid, false);
    assert.ok(invalidType.error?.includes('not supported'));
  });
});
