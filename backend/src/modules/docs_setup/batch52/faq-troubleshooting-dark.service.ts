export interface FaqDarkResult {
  hasPortOverrideBlock: boolean;
  hasEaddrinuseDiagnostic: boolean;
  isValid: boolean;
}

export class FaqTroubleshootingDarkService {
  public verifyFaqDark(markdown: string): FaqDarkResult {
    const hasPortOverrideBlock = markdown.includes("WS_PORT=") || markdown.includes("PORT=");
    const hasEaddrinuseDiagnostic = markdown.includes("EADDRINUSE");
    return {
      hasPortOverrideBlock,
      hasEaddrinuseDiagnostic,
      isValid: hasPortOverrideBlock && hasEaddrinuseDiagnostic
    };
  }
}
