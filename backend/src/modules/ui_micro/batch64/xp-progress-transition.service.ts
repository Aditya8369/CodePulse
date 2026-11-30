export class XpProgressTransitionService {
  public getProgressClasses(): string {
    return "h-full bg-primary transition-all duration-500 ease-out rounded-full";
  }

  public getProgressWidth(currentXp: number, targetXp: number): string {
    if (targetXp <= 0) return "0%";
    const pct = Math.min(100, Math.max(0, (currentXp / targetXp) * 100));
    return `${pct}%`;
  }
}
