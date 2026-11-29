import test from 'node:test';
import assert from 'node:assert/strict';
import { BattleRadarScanService } from './battle-radar-scan.service.ts';

test('BattleRadarScanService [L2-MODAL-A11Y-MOTION-006]', async (t) => {
  const service = new BattleRadarScanService();

  await t.test('calculates normalized sweep angle across time periods', () => {
    assert.equal(service.calculateSweepAngle(0, 2000), 0);
    assert.equal(service.calculateSweepAngle(1000, 2000), 180);
    assert.equal(service.calculateSweepAngle(1500, 2000), 270);
    assert.equal(service.calculateSweepAngle(2000, 2000), 0);
    assert.equal(service.calculateSweepAngle(500, 0), 0);
  });

  await t.test('detects blips within scanning radius', () => {
    const blips = [
      { id: 'player-1', x: 10, y: 10 },
      { id: 'player-2', x: 50, y: 50 },
      { id: 'player-3', x: 100, y: 100 }
    ];
    const detected = service.detectBlipsInRadius(blips, { x: 0, y: 0 }, 20);
    assert.equal(detected.length, 1);
    assert.equal(detected[0].id, 'player-1');
    assert.equal(service.detectBlipsInRadius(blips, { x: 0, y: 0 }, 0).length, 0);
  });

  await t.test('formats elapsed queue matchmaking time in mm:ss', () => {
    assert.equal(service.formatElapsedTime(0), '00:00');
    assert.equal(service.formatElapsedTime(65), '01:05');
    assert.equal(service.formatElapsedTime(-5), '00:00');
  });
});
