export class RateLimitHumanizerService {
  public humanize(retryAfterSeconds: number): string {
    if (retryAfterSeconds <= 0) return "You're all set to try your request again.";
    if (retryAfterSeconds < 60) return `You've reached the request limit. Please pause for ${retryAfterSeconds} seconds before trying again.`;
    const minutes = Math.ceil(retryAfterSeconds / 60);
    return `You've reached the request limit. Please wait approximately ${minutes} minutes for your quota to replenish.`;
  }
}
