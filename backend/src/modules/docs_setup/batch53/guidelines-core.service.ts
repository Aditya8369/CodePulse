export interface GuidelinesCoreResult {
  hasTypeScriptRules: boolean;
  hasShadcnUiStandards: boolean;
  isValid: boolean;
}

export class GuidelinesCoreService {
  public verifyGuidelinesCore(markdown: string): GuidelinesCoreResult {
    const hasTypeScriptRules = markdown.includes("TypeScript") && (markdown.includes("strict") || markdown.includes("interface"));
    const hasShadcnUiStandards = markdown.includes("shadcn/ui") || markdown.includes("shadcn");
    return {
      hasTypeScriptRules,
      hasShadcnUiStandards,
      isValid: hasTypeScriptRules && hasShadcnUiStandards
    };
  }
}
