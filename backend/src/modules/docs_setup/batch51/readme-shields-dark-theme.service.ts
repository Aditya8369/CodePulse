export interface ShieldsDarkThemeResult {
  hasThemeAwareBadgeStyle: boolean;
  hasValidAltText: boolean;
  isValid: boolean;
}

export class ReadmeShieldsDarkThemeService {
  public verifyShieldsDarkTheme(markdown: string): ShieldsDarkThemeResult {
    const hasThemeAwareBadgeStyle = markdown.includes('shields.io') && (markdown.includes('style=for-the-badge') || markdown.includes('style=flat-square') || markdown.includes('style=flat'));
    const hasValidAltText = /!\[[^\]]+\]\(https:\/\/img\.shields\.io/.test(markdown);
    return {
      hasThemeAwareBadgeStyle,
      hasValidAltText,
      isValid: hasThemeAwareBadgeStyle && hasValidAltText
    };
  }
}
