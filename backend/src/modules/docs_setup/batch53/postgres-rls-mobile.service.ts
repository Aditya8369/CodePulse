export interface PostgresRlsMobileResult {
  hasConciseSqlSnippets: boolean;
  hasRlsEnableCommand: boolean;
  isValid: boolean;
}

export class PostgresRlsMobileService {
  public verifyPostgresRlsMobile(markdown: string): PostgresRlsMobileResult {
    const hasConciseSqlSnippets = markdown.includes("CREATE POLICY") || markdown.includes("ALTER TABLE");
    const hasRlsEnableCommand = markdown.includes("ENABLE ROW LEVEL SECURITY");
    return {
      hasConciseSqlSnippets,
      hasRlsEnableCommand,
      isValid: hasConciseSqlSnippets && hasRlsEnableCommand
    };
  }
}
