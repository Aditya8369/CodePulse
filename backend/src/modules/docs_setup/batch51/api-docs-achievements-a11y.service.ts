export interface EndpointDocA11yResult {
  hasAchievementsEndpoint: boolean;
  hasXpEndpoint: boolean;
  hasAccessibleTableStructure: boolean;
  isValid: boolean;
}

export class ApiDocsAchievementsA11yService {
  public verifyEndpointsA11y(markdown: string): EndpointDocA11yResult {
    const hasAchievementsEndpoint = markdown.includes('/api/achievements');
    const hasXpEndpoint = markdown.includes('/api/xp');
    const hasAccessibleTableStructure = markdown.includes('| Endpoint |') && markdown.includes('| Method |');
    return {
      hasAchievementsEndpoint,
      hasXpEndpoint,
      hasAccessibleTableStructure,
      isValid: hasAchievementsEndpoint && hasXpEndpoint && hasAccessibleTableStructure
    };
  }
}
