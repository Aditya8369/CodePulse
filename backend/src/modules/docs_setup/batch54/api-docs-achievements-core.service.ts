export interface EndpointCoreResult {
  hasAchievementsEndpoint: boolean;
  hasXpProgressionEndpoint: boolean;
  isValid: boolean;
}

export class ApiDocsAchievementsCoreService {
  public verifyEndpointsCore(markdown: string): EndpointCoreResult {
    const hasAchievementsEndpoint = markdown.includes("/api/achievements");
    const hasXpProgressionEndpoint = markdown.includes("/api/xp");
    return {
      hasAchievementsEndpoint,
      hasXpProgressionEndpoint,
      isValid: hasAchievementsEndpoint && hasXpProgressionEndpoint
    };
  }
}
