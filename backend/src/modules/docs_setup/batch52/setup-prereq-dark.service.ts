export interface SetupPrereqDarkResult {
  hasNodePrereq: boolean;
  hasPnpmPrereq: boolean;
  isValid: boolean;
}

export class SetupPrereqDarkService {
  public verifySetupPrereqDark(markdown: string): SetupPrereqDarkResult {
    const hasNodePrereq = markdown.includes("Node 22") || markdown.includes("Node.js 22");
    const hasPnpmPrereq = markdown.includes("pnpm") && markdown.includes("install");
    return {
      hasNodePrereq,
      hasPnpmPrereq,
      isValid: hasNodePrereq && hasPnpmPrereq
    };
  }
}
