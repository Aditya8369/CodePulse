export interface CoreTruncateResult {
  display: string;
  tooltip: string;
  isTruncated: boolean;
}

export class UsernameTruncateCoreService {
  public format(username: string): CoreTruncateResult {
    const max = 15;
    const isTruncated = username.length > max;
    return {
      display: isTruncated ? `${username.slice(0, max)}…` : username,
      tooltip: username,
      isTruncated
    };
  }
}
