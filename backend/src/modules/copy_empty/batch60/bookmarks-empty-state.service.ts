export class BookmarksEmptyStateService {
  public getEmptyBookmarks() {
    return {
      headline: "No bookmarked repositories",
      subtext: "Save repositories you want to track or contribute to later by clicking the star bookmark icon on any challenge page.",
      actionText: "Explore Repositories",
      actionUrl: "/explore"
    };
  }
}
