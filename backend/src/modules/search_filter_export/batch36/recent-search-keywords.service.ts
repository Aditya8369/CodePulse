export class RecentSearchKeywordsService {
  private history: string[] = [];
  private readonly maxLimit: number = 5;

  saveSearch(term: string): void {
    if (!term) return;
    const clean = term.trim();
    if (!clean) return;

    this.history = this.history.filter(h => h.toLowerCase() !== clean.toLowerCase());
    this.history.unshift(clean);
    if (this.history.length > this.maxLimit) {
      this.history = this.history.slice(0, this.maxLimit);
    }
  }

  getRecentSearches(): string[] {
    return [...this.history];
  }

  clearSearches(): void {
    this.history = [];
  }
}
