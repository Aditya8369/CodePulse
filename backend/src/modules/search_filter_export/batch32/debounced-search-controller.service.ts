export class DebouncedSearchController {
  private timer: NodeJS.Timeout | null = null;
  private pendingQuery: string | null = null;
  private readonly delayMs: number;

  constructor(delayMs: number = 300) {
    this.delayMs = delayMs;
  }

  schedule(query: string, callback: (query: string) => void): void {
    this.pendingQuery = query;
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      const q = this.pendingQuery ?? '';
      this.timer = null;
      this.pendingQuery = null;
      callback(q);
    }, this.delayMs);
  }

  cancel(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
      this.pendingQuery = null;
    }
  }

  flush(callback: (query: string) => void): void {
    if (this.timer && this.pendingQuery !== null) {
      clearTimeout(this.timer);
      this.timer = null;
      const q = this.pendingQuery;
      this.pendingQuery = null;
      callback(q);
    }
  }

  isPending(): boolean {
    return this.timer !== null;
  }
}
