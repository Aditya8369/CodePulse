export class FeedZeroActivityService {
  public getZeroActivityFeed(hasActiveFilters: boolean) {
    return {
      headline: hasActiveFilters ? "No activity matching current filters" : "Your community feed is quiet",
      subtext: hasActiveFilters ? "Try clearing your tag filters or date ranges to see more global activity." : "Follow repository maintainers or join open guilds to populate your stream.",
      showResetButton: hasActiveFilters
    };
  }
}
