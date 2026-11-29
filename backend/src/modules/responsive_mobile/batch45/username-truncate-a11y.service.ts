export interface UsernameA11yResult {
  ariaLabel: string;
  titleTooltip: string;
  hasFullAccessibility: boolean;
}

export class UsernameTruncateA11yService {
  public getAccessibleUsernameProps(fullUsername: string): UsernameA11yResult {
    return {
      ariaLabel: fullUsername,
      titleTooltip: fullUsername,
      hasFullAccessibility: fullUsername.length > 0
    };
  }
}
