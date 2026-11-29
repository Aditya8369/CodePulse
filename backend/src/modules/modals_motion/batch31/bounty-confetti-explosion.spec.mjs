import test from 'node:test';
import assert from 'node:assert/strict';
import { BountyConfettiExplosionService } from './bounty-confetti-explosion.service.ts';

test('BountyConfettiExplosionService [L2-MODAL-A11Y-MOTION-002]', async (t) => {
  const service = new BountyConfettiExplosionService();

  await t.test('generates particle batch within bounds and assigned colors', () => {
    const particles = service.generateParticles(25);
    assert.equal(particles.length, 25);
    assert.ok(particles[0].color);
    assert.ok(particles[0].decay > 0.9);

    const minClamped = service.generateParticles(2);
    assert.equal(minClamped.length, 10);
    const maxClamped = service.generateParticles(500);
    assert.equal(maxClamped.length, 200);
  });

  await t.test('calculates physics deceleration and gravity in next frame', () => {
    const next = service.calculateNextFrame({ vx: 4, vy: -6, decay: 0.95 });
    assert.ok(next.vx < 4);
    assert.ok(next.vy > -6);
  });
});
