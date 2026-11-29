export interface RlsGuideResult {
  hasPolicyExamples: boolean;
  hasRoleSwitching: boolean;
  isValid: boolean;
}

export class PostgresRlsGuideVerifierService {
  public verifyRlsGuide(markdown: string): RlsGuideResult {
    const hasPolicyExamples = markdown.includes('CREATE POLICY') || markdown.includes('ENABLE ROW LEVEL SECURITY');
    const hasRoleSwitching = markdown.includes('SET ROLE') || markdown.includes('auth.uid()');
    return {
      hasPolicyExamples,
      hasRoleSwitching,
      isValid: hasPolicyExamples && hasRoleSwitching
    };
  }
}
