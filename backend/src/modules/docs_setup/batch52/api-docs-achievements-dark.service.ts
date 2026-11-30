export interface EndpointDocDarkResult {
  hasAchievementsEndpoint: boolean;
  hasXpEndpoint: boolean;
  hasHighContrastCallouts: boolean;
  isValid: boolean;
}

export class ApiDocsAchievementsDarkService {
  public verifyEndpointsDark(markdown: string): EndpointDocDarkResult {
    const hasAchievementsEndpoint = markdown.includes("/api/achievements");
    const hasXpEndpoint = markdown.includes("/api/xp");
    const hasHighContrastCallouts = markdown.includes("GET") || markdown.includes("**GET**");
    return {
      hasAchievementsEndpoint,
      hasXpEndpoint,
      hasHighContrastCallouts,
      isValid: hasAchievementsEndpoint && hasXpEndpoint && hasHighContrastCallouts
    };
  }
}
