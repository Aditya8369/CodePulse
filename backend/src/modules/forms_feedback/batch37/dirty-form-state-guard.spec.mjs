import test from 'node:test';
import assert from 'node:assert/strict';
import { DirtyFormStateGuardService } from './dirty-form-state-guard.service.ts';

test('DirtyFormStateGuardService [L2-FORMS-FEEDBACK-060]', async (t) => {
  const service = new DirtyFormStateGuardService();

  await t.test('detects dirty form states and returns warning message', () => {
    const initial = { username: 'alice', bio: 'engineer' };
    const clean = { username: 'alice', bio: 'engineer' };
    const dirty = { username: 'alice', bio: 'senior engineer' };

    assert.equal(service.isFormDirty(initial, clean), false);
    assert.equal(service.getNavigationWarning(false), null);

    assert.equal(service.isFormDirty(initial, dirty), true);
    assert.ok(service.getNavigationWarning(true)?.includes('unsaved changes'));
  });
});
