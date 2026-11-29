export class MultiSelectPillFilterManager {
  private selectedPills = new Set<string>();

  togglePill(value: string): boolean {
    if (!value || !value.trim()) return false;
    const clean = value.trim();
    if (this.selectedPills.has(clean)) {
      this.selectedPills.delete(clean);
      return false; // unselected
    } else {
      this.selectedPills.add(clean);
      return true; // selected
    }
  }

  setSelected(values: string[]): void {
    this.selectedPills.clear();
    if (Array.isArray(values)) {
      values.forEach(v => {
        if (v && v.trim()) this.selectedPills.add(v.trim());
      });
    }
  }

  getSelectedPills(): string[] {
    return Array.from(this.selectedPills);
  }

  hasPill(value: string): boolean {
    return this.selectedPills.has(value?.trim() || '');
  }

  clear(): void {
    this.selectedPills.clear();
  }

  filterByPills<T>(items: T[], getPills: (item: T) => string[]): T[] {
    if (this.selectedPills.size === 0) return [...items];
    const selected = Array.from(this.selectedPills);
    return items.filter(item => {
      const itemPills = getPills(item) || [];
      return selected.some(s => itemPills.includes(s));
    });
  }
}
