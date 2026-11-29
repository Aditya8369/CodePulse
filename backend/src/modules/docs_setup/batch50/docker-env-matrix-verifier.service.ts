export interface EnvMatrixResult {
  hasDbUrl: boolean;
  hasJwtSecret: boolean;
  hasRedisUrl: boolean;
  isValid: boolean;
}

export class DockerEnvMatrixVerifierService {
  public verifyEnvMatrix(markdown: string): EnvMatrixResult {
    const hasDbUrl = markdown.includes('DATABASE_URL');
    const hasJwtSecret = markdown.includes('JWT_SECRET');
    const hasRedisUrl = markdown.includes('REDIS_URL');
    return {
      hasDbUrl,
      hasJwtSecret,
      hasRedisUrl,
      isValid: hasDbUrl && hasJwtSecret && hasRedisUrl
    };
  }
}
