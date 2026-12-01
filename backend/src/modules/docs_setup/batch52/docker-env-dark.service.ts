export interface DockerEnvDarkResult {
  hasTableMarkdown: boolean;
  hasDatabaseConfig: boolean;
  isValid: boolean;
}

export class DockerEnvDarkService {
  public verifyDockerEnvDark(markdown: string): DockerEnvDarkResult {
    const hasTableMarkdown = markdown.includes("| Variable |") && markdown.includes("| Description |");
    const hasDatabaseConfig = markdown.includes("DATABASE_URL") && markdown.includes("POSTGRES_USER");
    return {
      hasTableMarkdown,
      hasDatabaseConfig,
      isValid: hasTableMarkdown && hasDatabaseConfig
    };
  }
}
