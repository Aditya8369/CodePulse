export class BountyConfettiExplosionService {
  generateParticles(count: number = 50, colors: string[] = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899']) {
    const safeCount = Math.max(10, Math.min(count, 200));
    const safeColors = colors.length > 0 ? colors : ['#3b82f6'];

    return Array.from({ length: safeCount }, (_, i) => {
      const angle = (Math.PI / 3) + (Math.random() * (Math.PI / 3)); // 60 to 120 degrees
      const speed = 5 + Math.random() * 8;
      return {
        id: `particle-${i}`,
        vx: Math.cos(angle) * speed * (Math.random() > 0.5 ? 1 : -1),
        vy: -Math.sin(angle) * speed,
        size: 4 + Math.random() * 4,
        color: safeColors[i % safeColors.length],
        rotation: Math.random() * 360,
        decay: 0.92 + Math.random() * 0.05
      };
    });
  }

  calculateNextFrame(particle: {
    vx: number;
    vy: number;
    decay: number;
    gravity?: number;
  }) {
    const gravity = particle.gravity ?? 0.35;
    return {
      vx: particle.vx * particle.decay,
      vy: (particle.vy + gravity) * particle.decay
    };
  }
}
