export interface SetupPrereqCoreResult {
  hasNode22Prereq: boolean;
  hasPnpmPrereq: boolean;
  isValid: boolean;
}

export class SetupPrereqCoreService {
  public verifySetupPrereqCore(markdown: string): SetupPrereqCoreResult {
    const hasNode22Prereq = markdown.includes("Node 22") || markdown.includes("Node.js >= 22");
    const hasPnpmPrereq = markdown.includes("pnpm");
    return {
      hasNode22Prereq,
      hasPnpmPrereq,
      isValid: hasNode22Prereq && hasPnpmPrereq
    };
  }
}
