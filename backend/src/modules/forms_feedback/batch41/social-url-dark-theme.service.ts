export interface UrlValidationResult {
  url: string;
  isValid: boolean;
  platform: string;
  error?: string;
  inputBorder: string;
  inputBg: string;
}

export class SocialUrlDarkThemeService {
  private allowedDomains: Record<string, RegExp> = {
    github: /^https:\/\/(www\.)?github\.com\/[A-Za-z0-9_-]+\/?$/,
    twitter: /^https:\/\/(www\.)?(twitter|x)\.com\/[A-Za-z0-9_]+\/?$/,
    linkedin: /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/
  };

  public validateUrl(
    url: string,
    platform: 'github' | 'twitter' | 'linkedin',
    isDarkTheme: boolean = true,
    isHighContrast: boolean = false
  ): UrlValidationResult {
    const trimmed = url.trim();
    const pattern = this.allowedDomains[platform];

    let isValid = false;
    let error: string | undefined;

    if (!trimmed) {
      isValid = false;
      error = 'URL is required';
    } else if (!trimmed.startsWith('https://')) {
      isValid = false;
      error = 'Only secure HTTPS URLs are permitted';
    } else if (pattern && !pattern.test(trimmed)) {
      isValid = false;
      error = `Invalid ${platform} profile URL structure`;
    } else {
      isValid = true;
    }

    let inputBorder = isValid ? '#27272a' : '#ef4444';
    let inputBg = isDarkTheme ? '#09090b' : '#ffffff';

    if (isHighContrast) {
      inputBorder = isValid ? '#ffffff' : '#ff4d4f';
      inputBg = '#000000';
    }

    return {
      url: trimmed,
      isValid,
      platform,
      error,
      inputBorder,
      inputBg
    };
  }
}
