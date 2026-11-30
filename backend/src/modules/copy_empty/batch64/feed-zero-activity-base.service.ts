export class FeedZeroActivityBaseService {
  public getPlaceholderState(isFiltered: boolean) {
    return {
      title: "No Activity Found",
      description: isFiltered ? "Try resetting your active filters to view all activity." : "Your feed is currently empty. Follow developers to see updates.",
      action: isFiltered ? "RESET_FILTERS" : "EXPLORE_PEOPLE"
    };
  }
}
