export class RateLimitMobileService {
  public getMobileRateLimitNotice(retrySeconds: number) {
    return {
      boxClass: "p-3.5 rounded-lg border border-amber-500/40 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-medium flex items-center justify-between gap-2",
      text: `Rate limited. Retry in ${retrySeconds}s`,
      retrySeconds
    };
  }
}
