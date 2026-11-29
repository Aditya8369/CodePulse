export interface EndpointDocResult {
  hasAchievementsEndpoint: boolean;
  hasXpEndpoint: boolean;
  isValid: boolean;
}

export class ApiDocsAchievementsVerifierService {
  public verifyEndpoints(markdown: string): EndpointDocResult {
    const hasAchievementsEndpoint = markdown.includes('/api/achievements');
    const hasXpEndpoint = markdown.includes('/api/xp');
    return {
      hasAchievementsEndpoint,
      hasXpEndpoint,
      isValid: hasAchievementsEndpoint && hasXpEndpoint
    };
  }
}
