export class ZeroSearchBaseService {
  public getEmptySearchDetails(searchTerm: string) {
    return {
      term: searchTerm.trim(),
      emptyText: `No matches for "${searchTerm.trim()}"`,
      resetTag: "CLEAR_FILTER"
    };
  }
}
