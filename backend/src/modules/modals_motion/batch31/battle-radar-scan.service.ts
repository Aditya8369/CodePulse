export class BattleRadarScanService {
  calculateSweepAngle(elapsedMs: number, periodMs: number = 2000): number {
    if (periodMs <= 0) return 0;
    const normalized = (elapsedMs % periodMs) / periodMs;
    return Math.floor(normalized * 360);
  }

  detectBlipsInRadius(
    blips: Array<{ id: string; x: number; y: number }>,
    center: { x: number; y: number },
    radius: number
  ): Array<{ id: string; distance: number }> {
    if (radius <= 0) return [];
    return blips
      .map(b => {
        const dx = b.x - center.x;
        const dy = b.y - center.y;
        const distance = Math.hypot(dx, dy);
        return { id: b.id, distance: Math.round(distance * 100) / 100 };
      })
      .filter(b => b.distance <= radius);
  }

  formatElapsedTime(seconds: number): string {
    const safeSec = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(safeSec / 60);
    const secs = safeSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
