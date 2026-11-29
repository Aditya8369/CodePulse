export interface PrereqResult {
  hasNodeVersion: boolean;
  hasPnpmVersion: boolean;
  isValid: boolean;
}

export class SetupPrereqVerifierService {
  public verifyPrerequisites(markdown: string): PrereqResult {
    const hasNodeVersion = markdown.includes('Node') && (markdown.includes('20') || markdown.includes('22') || markdown.includes('24'));
    const hasPnpmVersion = markdown.includes('pnpm');
    return {
      hasNodeVersion,
      hasPnpmVersion,
      isValid: hasNodeVersion && hasPnpmVersion
    };
  }
}
