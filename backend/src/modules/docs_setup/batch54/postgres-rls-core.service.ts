export interface PostgresRlsCoreResult {
  hasRlsActivation: boolean;
  hasPolicyStatement: boolean;
  isValid: boolean;
}

export class PostgresRlsCoreService {
  public verifyPostgresRlsCore(markdown: string): PostgresRlsCoreResult {
    const hasRlsActivation = markdown.includes("ENABLE ROW LEVEL SECURITY");
    const hasPolicyStatement = markdown.includes("CREATE POLICY");
    return {
      hasRlsActivation,
      hasPolicyStatement,
      isValid: hasRlsActivation && hasPolicyStatement
    };
  }
}
