export interface FaqA11yResult {
  hasSemanticHeadings: boolean;
  hasTroubleshootingContent: boolean;
  isValid: boolean;
}

export class FaqTroubleshootingA11yService {
  public verifyFaqA11y(markdown: string): FaqA11yResult {
    const hasSemanticHeadings = markdown.includes('### WebSockets FAQ') || markdown.includes('## Troubleshooting');
    const hasTroubleshootingContent = markdown.includes('EADDRINUSE') && (markdown.includes('WS_PORT') || markdown.includes('PORT='));
    return {
      hasSemanticHeadings,
      hasTroubleshootingContent,
      isValid: hasSemanticHeadings && hasTroubleshootingContent
    };
  }
}
