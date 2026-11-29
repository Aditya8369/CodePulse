export interface UsernameDisplayResult {
  displayUsername: string;
  isTruncated: boolean;
  tooltipText: string;
  cssClass: string;
}

export class UsernameTruncateTooltipService {
  public formatUsername(
    rawUsername: string | null | undefined,
    maxChars: number = 14
  ): UsernameDisplayResult {
    const username = (rawUsername || '').trim() || 'Anonymous';
    const isTruncated = username.length > maxChars;
    const displayUsername = isTruncated ? `${username.slice(0, maxChars)}…` : username;

    return {
      displayUsername,
      isTruncated,
      tooltipText: username,
      cssClass: isTruncated ? 'truncate max-w-[120px] inline-block font-mono' : 'inline-block font-mono'
    };
  }
}
