export class FeedZeroActivityWcagService {
  public getZeroActivityWcag(hasFilters: boolean) {
    return {
      statusRole: "status" as const,
      "aria-label": "Community activity stream status",
      buttonAriaLabel: hasFilters ? "Reset active activity filters to view all global events" : "Explore community repositories"
    };
  }
}
