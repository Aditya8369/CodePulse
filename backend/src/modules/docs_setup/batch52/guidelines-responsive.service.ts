export interface GuidelinesResponsiveResult {
  hasMobileFriendlyCodeBlocks: boolean;
  hasShadcnResponsiveRules: boolean;
  isValid: boolean;
}

export class GuidelinesResponsiveService {
  public verifyGuidelinesResponsive(markdown: string): GuidelinesResponsiveResult {
    const hasMobileFriendlyCodeBlocks = markdown.includes("tsx") || markdown.includes("typescript");
    const hasShadcnResponsiveRules = markdown.includes("className") && (markdown.includes("sm:") || markdown.includes("md:"));
    return {
      hasMobileFriendlyCodeBlocks,
      hasShadcnResponsiveRules,
      isValid: hasMobileFriendlyCodeBlocks && hasShadcnResponsiveRules
    };
  }
}
