export interface DockerEnvMobileResult {
  hasMobileKeyValueFormat: boolean;
  hasContainerVars: boolean;
  isValid: boolean;
}

export class DockerEnvMobileService {
  public verifyDockerEnvMobile(markdown: string): DockerEnvMobileResult {
    const hasMobileKeyValueFormat = markdown.includes("- `NODE_ENV`") || markdown.includes("- `DATABASE_URL`");
    const hasContainerVars = markdown.includes("DATABASE_URL") && markdown.includes("REDIS_URL");
    return {
      hasMobileKeyValueFormat,
      hasContainerVars,
      isValid: hasMobileKeyValueFormat && hasContainerVars
    };
  }
}
