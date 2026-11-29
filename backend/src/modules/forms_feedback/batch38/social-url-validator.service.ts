export class SocialUrlValidatorService {
  readonly ALLOWED_DOMAINS: readonly string[] = [
    'github.com',
    'linkedin.com',
    'twitter.com',
    'x.com',
    'codepulse.dev'
  ];

  validateUrl(inputUrl: string, allowCustomDomains: boolean = false): {
    isValid: boolean;
    error?: string;
  } {
    if (!inputUrl || !inputUrl.trim()) {
      return { isValid: false, error: 'URL cannot be empty' };
    }
    try {
      const parsed = new URL(inputUrl.trim());
      if (parsed.protocol !== 'https:') {
        return { isValid: false, error: 'Only HTTPS URLs are permitted' };
      }
      if (!allowCustomDomains) {
        const hostname = parsed.hostname.toLowerCase();
        const isAllowed = this.ALLOWED_DOMAINS.some(d => hostname === d || hostname.endsWith('.' + d));
        if (!isAllowed) {
          return { isValid: false, error: `Domain '${hostname}' is not in the approved social domain whitelist` };
        }
      }
      return { isValid: true };
    } catch {
      return { isValid: false, error: 'Invalid URL format' };
    }
  }
}
