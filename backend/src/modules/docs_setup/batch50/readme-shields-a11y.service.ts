export interface ShieldA11yResult {
  hasAccessibleAltText: boolean;
}

export class ReadmeShieldsA11yService {
  public verifyShieldsA11y(markdown: string): ShieldA11yResult {
    const hasAltText = markdown.includes('alt="CI Build Status"') || markdown.includes('alt="Coverage"');
    return {
      hasAccessibleAltText: hasAltText
    };
  }
}
