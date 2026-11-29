export interface TruncateDarkTokens {
  formattedUsername: string;
  textColor: string;
  tooltipBg: string;
}

export class UsernameTruncateDarkContrastService {
  public formatUsername(username: string, isHighContrast: boolean = false): TruncateDarkTokens {
    const max = 12;
    const truncated = username.length > max ? `${username.slice(0, max)}…` : username;

    return {
      formattedUsername: truncated,
      textColor: isHighContrast ? '#ffffff' : '#e4e4e7',
      tooltipBg: isHighContrast ? '#000000' : '#18181b'
    };
  }
}
