export interface PostgresRlsDarkResult {
  hasSqlHighlighting: boolean;
  hasRoleSwitchVerification: boolean;
  isValid: boolean;
}

export class PostgresRlsDarkService {
  public verifyPostgresRlsDark(markdown: string): PostgresRlsDarkResult {
    const hasSqlHighlighting = markdown.includes("ROW LEVEL SECURITY");
    const hasRoleSwitchVerification = markdown.includes("SET ROLE") || markdown.includes("RESET ROLE");
    return {
      hasSqlHighlighting,
      hasRoleSwitchVerification,
      isValid: hasSqlHighlighting && hasRoleSwitchVerification
    };
  }
}
