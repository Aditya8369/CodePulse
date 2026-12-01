export interface FaqMobileResult {
  hasPortCollisionSection: boolean;
  hasKillCommand: boolean;
  isValid: boolean;
}

export class FaqTroubleshootingMobileService {
  public verifyFaqMobile(markdown: string): FaqMobileResult {
    const hasPortCollisionSection = markdown.includes("WebSockets Port Collision") || markdown.includes("EADDRINUSE");
    const hasKillCommand = markdown.includes("kill") || markdown.includes("fuser") || markdown.includes("PORT=");
    return {
      hasPortCollisionSection,
      hasKillCommand,
      isValid: hasPortCollisionSection && hasKillCommand
    };
  }
}
