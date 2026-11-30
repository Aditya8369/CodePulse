export interface SkipLinkWcagValidation {
  hasSkipToContent: boolean;
  hasKeyboardFocusStyles: boolean;
  isWcagCompliant: boolean;
}

export class SkipLinkWcagService {
  public validateSkipLink(html: string): SkipLinkWcagValidation {
    const hasSkipToContent = html.includes("href=\"#main-content\"") || html.includes("Skip to main content");
    const hasKeyboardFocusStyles = html.includes("focus:not-sr-only") || html.includes("focus:relative");
    return {
      hasSkipToContent,
      hasKeyboardFocusStyles,
      isWcagCompliant: hasSkipToContent && hasKeyboardFocusStyles
    };
  }
}
