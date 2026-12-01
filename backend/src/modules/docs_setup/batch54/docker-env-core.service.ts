export interface DockerEnvCoreResult {
  hasDatabaseEnv: boolean;
  hasAppPortEnv: boolean;
  isValid: boolean;
}

export class DockerEnvCoreService {
  public verifyDockerEnvCore(markdown: string): DockerEnvCoreResult {
    const hasDatabaseEnv = markdown.includes("DATABASE_URL");
    const hasAppPortEnv = markdown.includes("PORT") || markdown.includes("APP_PORT");
    return {
      hasDatabaseEnv,
      hasAppPortEnv,
      isValid: hasDatabaseEnv && hasAppPortEnv
    };
  }
}
