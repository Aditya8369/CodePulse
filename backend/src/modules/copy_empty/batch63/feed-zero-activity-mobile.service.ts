export class FeedZeroActivityMobileService {
  public getMobileFeedState(hasFilters: boolean) {
    return {
      containerClass: "p-6 text-center border border-dashed rounded-xl flex flex-col items-center justify-center gap-2",
      buttonClass: "w-full max-w-xs min-h-[40px] px-3 py-2 text-xs font-semibold rounded-md border bg-background hover:bg-muted touch-manipulation",
      message: hasFilters ? "No events found for current filters" : "No community activity recorded yet"
    };
  }
}
