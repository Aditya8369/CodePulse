import test from 'node:test';
import assert from 'node:assert/strict';
import { RepoDeletionConfirmationService } from './repo-deletion-confirmation.service.ts';

test('RepoDeletionConfirmationService [L2-MODAL-A11Y-MOTION-005]', async (t) => {
  const service = new RepoDeletionConfirmationService();

  await t.test('validates exact repository name confirmation', () => {
    assert.deepEqual(service.validateConfirmation('my-awesome-repo', 'my-awesome-repo'), { canDelete: true });
    assert.equal(service.validateConfirmation('my-repo', 'my-REPO').canDelete, false);
    assert.equal(service.validateConfirmation('my-repo', '').canDelete, false);
    assert.equal(service.validateConfirmation('', 'my-repo').canDelete, false);
  });

  await t.test('generates deletion audit payload with timestamp', () => {
    const payload = service.generateAuditConfirmationPayload('r123', 'test-repo', 'u456');
    assert.equal(payload.repoId, 'r123');
    assert.equal(payload.status, 'CONFIRMED_FOR_DELETION');
    assert.ok(payload.confirmedAt);
  });
});
