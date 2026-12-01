export class MentorshipInboxDarkService {
  public getDarkInboxState() {
    return {
      cardClass: "border border-zinc-800 bg-zinc-900/60 rounded-xl p-8 text-center text-zinc-200",
      iconClass: "mx-auto h-12 w-12 text-zinc-500 dark:text-zinc-400 mb-4",
      ctaButtonClass: "inline-flex items-center justify-center rounded-lg bg-zinc-100 text-zinc-900 hover:bg-zinc-200 px-4 py-2 text-sm font-semibold transition-colors"
    };
  }
}
