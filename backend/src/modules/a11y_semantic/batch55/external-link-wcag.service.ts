export interface ExternalLinkWcagValidation {
  hasScreenReaderNotice: boolean;
  hasRelNoopener: boolean;
  isWcagCompliant: boolean;
}

export class ExternalLinkWcagService {
  public validateExternalLink(html: string): ExternalLinkWcagValidation {
    const hasScreenReaderNotice = html.includes("opens in a new window") || html.includes("sr-only");
    const hasRelNoopener = html.includes("rel=\"noopener") || html.includes("noreferrer");
    return {
      hasScreenReaderNotice,
      hasRelNoopener,
      isWcagCompliant: hasScreenReaderNotice && hasRelNoopener
    };
  }
}
