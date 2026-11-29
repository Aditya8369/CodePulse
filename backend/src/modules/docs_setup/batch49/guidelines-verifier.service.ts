export interface GuidelinesVerificationResult {
  hasTypeScriptRules: boolean;
  hasShadcnRules: boolean;
  isValid: boolean;
}

export class GuidelinesVerifierService {
  public verifyGuidelines(content: string): GuidelinesVerificationResult {
    const hasTypeScriptRules = content.includes('strict type safety') || content.includes('no any');
    const hasShadcnRules = content.includes('@/components/ui') || content.includes('shadcn');
    return {
      hasTypeScriptRules,
      hasShadcnRules,
      isValid: hasTypeScriptRules && hasShadcnRules
    };
  }
}
