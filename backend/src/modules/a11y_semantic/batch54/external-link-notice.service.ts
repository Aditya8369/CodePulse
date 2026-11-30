export interface ExternalLinkNoticeResult {
  ariaLabel: string;
  screenReaderText: string;
  rel: string;
  target: string;
}

export class ExternalLinkNoticeService {
  public getExternalLinkAttributes(baseLabel: string): ExternalLinkNoticeResult {
    return {
      ariaLabel: `${baseLabel} (opens in a new window)`,
      screenReaderText: "(opens in a new window)",
      rel: "noopener noreferrer",
      target: "_blank"
    };
  }
}
