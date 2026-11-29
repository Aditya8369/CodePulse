export interface FaqVerificationResult {
  hasEaddrinuseGuide: boolean;
  hasPortEnvOverride: boolean;
  isValid: boolean;
}

export class FaqTroubleshootingVerifierService {
  public verifyFaqSection(markdown: string): FaqVerificationResult {
    const hasEaddrinuseGuide = markdown.includes('EADDRINUSE');
    const hasPortEnvOverride = markdown.includes('PORT=') || markdown.includes('WS_PORT');
    return {
      hasEaddrinuseGuide,
      hasPortEnvOverride,
      isValid: hasEaddrinuseGuide && hasPortEnvOverride
    };
  }
}
