export class RateLimitWcagService {
  public getRateLimitAlert(secondsRemaining: number) {
    return {
      role: "alert" as const,
      "aria-live": "polite" as const,
      message: `Rate limit reached. Quota replenishment in ${secondsRemaining}s.`,
      retrySeconds: secondsRemaining
    };
  }
}
