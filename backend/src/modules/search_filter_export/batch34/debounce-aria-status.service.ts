export class DebounceAriaStatusService {
  getSearchStatusAnnouncement(isSearching: boolean, resultCount: number, query: string): string {
    if (isSearching) {
      return `Searching for "${query}"...`;
    }
    if (!query || !query.trim()) {
      return `Search cleared. Showing ${resultCount} repositories.`;
    }
    return `Found ${resultCount} result${resultCount === 1 ? '' : 's'} for "${query}".`;
  }
}
