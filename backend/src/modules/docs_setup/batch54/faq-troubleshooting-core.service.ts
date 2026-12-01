export interface FaqCoreResult {
  hasPortCollisionTitle: boolean;
  hasResolutionSteps: boolean;
  isValid: boolean;
}

export class FaqTroubleshootingCoreService {
  public verifyFaqCore(markdown: string): FaqCoreResult {
    const hasPortCollisionTitle = markdown.includes("Port Collision") || markdown.includes("EADDRINUSE");
    const hasResolutionSteps = markdown.includes("PORT=") || markdown.includes("lsof -i");
    return {
      hasPortCollisionTitle,
      hasResolutionSteps,
      isValid: hasPortCollisionTitle && hasResolutionSteps
    };
  }
}
