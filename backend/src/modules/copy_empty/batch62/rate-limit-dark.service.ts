export class RateLimitDarkService {
  public getDarkRateLimitBanner(retrySeconds: number) {
    return {
      bannerClass: "rounded-lg border border-amber-500/30 bg-amber-950/40 p-4 text-amber-200 flex items-center justify-between",
      message: `Rate limit active. Next request allowed in ${retrySeconds}s.`,
      retrySeconds
    };
  }
}
