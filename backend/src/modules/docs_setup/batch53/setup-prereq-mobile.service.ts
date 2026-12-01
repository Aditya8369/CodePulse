export interface SetupPrereqMobileResult {
  hasMobileCheckmarkList: boolean;
  hasVersionTargets: boolean;
  isValid: boolean;
}

export class SetupPrereqMobileService {
  public verifySetupPrereqMobile(markdown: string): SetupPrereqMobileResult {
    const hasMobileCheckmarkList = markdown.includes("✔") || markdown.includes("- [x]") || markdown.includes("- Node");
    const hasVersionTargets = markdown.includes("22") && markdown.includes("pnpm");
    return {
      hasMobileCheckmarkList,
      hasVersionTargets,
      isValid: hasMobileCheckmarkList && hasVersionTargets
    };
  }
}
