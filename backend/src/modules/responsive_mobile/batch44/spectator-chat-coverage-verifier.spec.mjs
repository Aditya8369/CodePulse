import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SpectatorChatCoverageVerifierService } from './spectator-chat-coverage-verifier.service.ts';

test('SpectatorChatCoverageVerifierService [L2-RESPONSIVE-MOBILE-047]', async (t) => {
  const service = new SpectatorChatCoverageVerifierService();

  await t.test('verifies sheet lifecycle attributes', () => {
    const res = service.verifySheetLifecycle();
    assert.equal(res.canDismissOnBackdrop, true);
    assert.equal(res.supportedBreakpoints.length, 4);
  });
});
