export interface CountdownResult {
  currentLength: number;
  maxLength: number;
  remaining: number;
  isOverLimit: boolean;
  statusText: string;
}

export class BioCountdownService {
  public calculateCountdown(
    currentLength: number,
    maxLength: number = 250
  ): CountdownResult {
    const remaining = maxLength - currentLength;
    const isOverLimit = remaining < 0;

    return {
      currentLength,
      maxLength,
      remaining,
      isOverLimit,
      statusText: isOverLimit ? `${Math.abs(remaining)} characters over limit` : `${remaining} characters remaining`
    };
  }
}
