export interface MobileUrlValidation {
  isValid: boolean;
  error?: string;
  badgeLayout: 'inline' | 'stacked';
  fontSizeClass: string;
}

export class SocialUrlMobileViewportService {
  public validateSocialUrlMobile(
    url: string,
    platform: 'github' | 'twitter' | 'linkedin',
    viewportWidth: number
  ): MobileUrlValidation {
    const trimmed = url.trim();
    const isMobile = viewportWidth < 640;

    let isValid = false;
    let error: string | undefined;

    if (!trimmed) {
      error = 'URL is required';
    } else if (!trimmed.startsWith('https://')) {
      error = 'Must start with https://';
    } else {
      isValid = true;
    }

    return {
      isValid,
      error,
      badgeLayout: isMobile ? 'stacked' : 'inline',
      fontSizeClass: isMobile ? 'text-xs leading-snug' : 'text-sm'
    };
  }
}
