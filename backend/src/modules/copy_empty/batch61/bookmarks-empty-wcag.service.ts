export class BookmarksEmptyWcagService {
  public getEmptyBookmarksProps() {
    return {
      containerRole: "region" as const,
      "aria-label": "Empty bookmarks section",
      illustrationAriaHidden: true,
      actionAriaLabel: "Explore repositories to add to bookmarks"
    };
  }
}
