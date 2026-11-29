import test from 'node:test';
import assert from 'node:assert/strict';
import { OverlayEscapeRegistryService } from './overlay-escape-registry.service.ts';

test('OverlayEscapeRegistryService [L2-MODAL-A11Y-MOTION-003]', async (t) => {
  const registry = new OverlayEscapeRegistryService();

  await t.test('handles LIFO escape dismissal across overlays', () => {
    registry.pushOverlay('modal-1');
    registry.pushOverlay('drawer-2');
    assert.equal(registry.getActiveStackDepth(), 2);

    const res1 = registry.handleEscapeKey();
    assert.equal(res1.handled, true);
    assert.equal(res1.dismissedId, 'drawer-2');

    const res2 = registry.handleEscapeKey();
    assert.equal(res2.handled, true);
    assert.equal(res2.dismissedId, 'modal-1');

    const res3 = registry.handleEscapeKey();
    assert.equal(res3.handled, false);
  });

  await t.test('removes specific overlay by ID', () => {
    registry.pushOverlay('dialog-a');
    registry.pushOverlay('dialog-b');
    assert.equal(registry.removeOverlay('dialog-a'), true);
    assert.equal(registry.removeOverlay('non-existent'), false);
    assert.equal(registry.getActiveStackDepth(), 1);
  });
});
