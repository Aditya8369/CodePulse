import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DirtyFormModalGuardService } from './dirty-form-modal-guard.service.ts';

test('DirtyFormModalGuardService [L2-FORMS-FEEDBACK-010]', async (t) => {
  const service = new DirtyFormModalGuardService();

  await t.test('permits immediate navigation when clean', () => {
    const res = service.evaluateNavigation(false, '/dashboard');
    assert.equal(res.canNavigate, true);
    assert.equal(res.promptModal, false);
  });

  await t.test('intercepts navigation when dirty and prompts confirmation modal', () => {
    const res = service.evaluateNavigation(true, '/explore');
    assert.equal(res.canNavigate, false);
    assert.equal(res.promptModal, true);
    assert.equal(res.pendingRoute, '/explore');
  });
});
