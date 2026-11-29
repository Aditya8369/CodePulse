export interface TruncateViewportResult {
  truncated: string;
  charLimit: number;
}

export class UsernameTruncateMobileService {
  public truncateForViewport(username: string, viewportWidth: number): TruncateViewportResult {
    let limit = 20;
    if (viewportWidth < 640) limit = 10;
    else if (viewportWidth < 1024) limit = 14;

    const truncated = username.length > limit ? `${username.slice(0, limit)}…` : username;
    return { truncated, charLimit: limit };
  }
}
