export class LanguageFilterPillsService {
  private activePills: Set<string> = new Set();

  toggle(pill: string): boolean {
    if (this.activePills.has(pill)) {
      this.activePills.delete(pill);
      return false;
    }
    this.activePills.add(pill);
    return true;
  }

  getPills(): string[] {
    return Array.from(this.activePills);
  }

  reset(): void {
    this.activePills.clear();
  }
}
