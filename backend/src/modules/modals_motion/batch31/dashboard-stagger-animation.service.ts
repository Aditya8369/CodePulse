export class DashboardStaggerAnimationService {
  calculateCardDelay(index: number, stepMs: number = 75, maxDelayMs: number = 600): number {
    if (index < 0) return 0;
    const computed = index * stepMs;
    return Math.min(computed, maxDelayMs);
  }

  getCardMotionVariants(index: number) {
    const delay = this.calculateCardDelay(index);
    return {
      initial: { opacity: 0, y: 16 },
      animate: {
        opacity: 1,
        y: 0,
        transition: {
          delay: delay / 1000,
          duration: 0.35,
          ease: [0.16, 1, 0.3, 1]
        }
      }
    };
  }
}
