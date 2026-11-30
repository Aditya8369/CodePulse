export interface DockerEnvA11yResult {
  hasAccessibleTable: boolean;
  hasRequiredEnvVars: boolean;
  isValid: boolean;
}

export class DockerEnvA11yService {
  public verifyDockerEnvMatrixA11y(markdown: string): DockerEnvA11yResult {
    const hasAccessibleTable = markdown.includes('| Variable |') && markdown.includes('| Description |');
    const hasRequiredEnvVars = markdown.includes('DATABASE_URL') && markdown.includes('REDIS_URL');
    return {
      hasAccessibleTable,
      hasRequiredEnvVars,
      isValid: hasAccessibleTable && hasRequiredEnvVars
    };
  }
}
