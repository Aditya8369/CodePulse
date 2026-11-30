export interface EndpointDocMobileResult {
  hasAchievementsEndpoint: boolean;
  hasXpEndpoint: boolean;
  isStackedLayout: boolean;
  isValid: boolean;
}

export class ApiDocsAchievementsMobileService {
  public verifyEndpointsMobile(markdown: string): EndpointDocMobileResult {
    const hasAchievementsEndpoint = markdown.includes("/api/achievements");
    const hasXpEndpoint = markdown.includes("/api/xp");
    const isStackedLayout = markdown.includes("###") || markdown.includes("- **");
    return {
      hasAchievementsEndpoint,
      hasXpEndpoint,
      isStackedLayout,
      isValid: hasAchievementsEndpoint && hasXpEndpoint && isStackedLayout
    };
  }
}
