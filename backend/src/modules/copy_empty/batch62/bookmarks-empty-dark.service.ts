export class BookmarksEmptyDarkService {
  public getDarkBookmarksProps() {
    return {
      wrapperClass: "flex flex-col items-center justify-center p-12 text-center text-zinc-300 bg-zinc-950/40 rounded-2xl border border-zinc-900",
      linkClass: "mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-100 text-zinc-900 font-semibold hover:bg-zinc-200 transition-colors text-sm"
    };
  }
}
