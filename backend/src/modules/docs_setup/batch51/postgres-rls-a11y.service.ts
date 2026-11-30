export interface PostgresRlsA11yResult {
  hasCodeLanguageSpec: boolean;
  hasPolicyTestSteps: boolean;
  isValid: boolean;
}

export class PostgresRlsA11yService {
  public verifyRlsGuideA11y(markdown: string): PostgresRlsA11yResult {
    const hasCodeLanguageSpec = markdown.includes('```sql') || markdown.includes('```bash');
    const hasPolicyTestSteps = markdown.includes('SET ROLE') && markdown.includes('ENABLE ROW LEVEL SECURITY');
    return {
      hasCodeLanguageSpec,
      hasPolicyTestSteps,
      isValid: hasCodeLanguageSpec && hasPolicyTestSteps
    };
  }
}
