export class ZeroSearchResultsService {
  public formatZeroResults(query: string) {
    const cleanQuery = query.trim();
    return {
      message: cleanQuery.length > 0
        ? `No repositories found matching \"${cleanQuery}\"`
        : "No repositories found",
      activeFilterTag: cleanQuery.length > 0 ? cleanQuery : null,
      clearAction: "CLEAR_SEARCH_FILTER"
    };
  }
}
