export class FeedZeroActivityDarkService {
  public getDarkPlaceholder(isFiltered: boolean) {
    return {
      boxClass: "rounded-xl border border-dashed border-zinc-800 p-10 text-center text-zinc-400",
      buttonClass: "mt-4 text-xs font-semibold text-zinc-300 hover:text-zinc-100 underline underline-offset-4",
      showReset: isFiltered
    };
  }
}
