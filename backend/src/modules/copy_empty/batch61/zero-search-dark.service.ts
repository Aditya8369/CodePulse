export class ZeroSearchDarkService {
  public getDarkSearchState(query: string) {
    return {
      query,
      badgeClass: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-zinc-800 text-zinc-200 border border-zinc-700",
      clearButtonClass: "text-zinc-400 hover:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-400 rounded"
    };
  }
}
