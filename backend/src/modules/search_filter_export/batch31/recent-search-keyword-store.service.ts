export class RecentSearchKeywordStore {
  private maxItems: number;
  private keywords: string[] = [];

  constructor(maxItems: number = 5) {
    this.maxItems = Math.max(1, maxItems);
  }

  addKeyword(keyword: string): void {
    if (!keyword) return;
    const trimmed = keyword.trim();
    if (!trimmed) return;

    // Case-insensitive removal of existing entry to push to head
    const lower = trimmed.toLowerCase();
    this.keywords = this.keywords.filter(k => k.toLowerCase() !== lower);
    this.keywords.unshift(trimmed);

    if (this.keywords.length > this.maxItems) {
      this.keywords = this.keywords.slice(0, this.maxItems);
    }
  }

  getRecentKeywords(): string[] {
    return [...this.keywords];
  }

  clearKeywords(): void {
    this.keywords = [];
  }

  removeKeyword(keyword: string): boolean {
    if (!keyword) return false;
    const lower = keyword.trim().toLowerCase();
    const prevLen = this.keywords.length;
    this.keywords = this.keywords.filter(k => k.toLowerCase() !== lower);
    return this.keywords.length < prevLen;
  }
}
