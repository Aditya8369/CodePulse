export interface UrlValidation {
  isValid: boolean;
  cleanedUrl: string;
  protocol: string;
  error?: string;
}

export class UrlSchemaValidatorService {
  public validateUrl(rawUrl: string): UrlValidation {
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      return { isValid: false, cleanedUrl: '', protocol: '', error: 'URL is required' };
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:') {
        return { isValid: false, cleanedUrl: trimmed, protocol: parsed.protocol, error: 'HTTPS protocol required' };
      }
      return { isValid: true, cleanedUrl: trimmed, protocol: 'https:' };
    } catch {
      return { isValid: false, cleanedUrl: trimmed, protocol: '', error: 'Malformed URL' };
    }
  }
}
