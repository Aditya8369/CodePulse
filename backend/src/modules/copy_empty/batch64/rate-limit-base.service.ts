export class RateLimitBaseService {
  public formatRateLimitMessage(seconds: number): string {
    if (seconds <= 0) return "You may proceed with your request.";
    return `Rate limit exceeded. Please wait ${seconds} second${seconds === 1 ? "" : "s"} before retrying.`;
  }
}
