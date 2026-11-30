export interface ShieldsCoreResult {
  hasCiBadge: boolean;
  hasCoverageBadge: boolean;
  isValid: boolean;
}

export class ReadmeShieldsCoreService {
  public verifyShieldsCore(markdown: string): ShieldsCoreResult {
    const hasCiBadge = markdown.includes("actions/workflow/status") || markdown.includes("CI");
    const hasCoverageBadge = markdown.includes("coverage") || markdown.includes("codecov");
    return {
      hasCiBadge,
      hasCoverageBadge,
      isValid: hasCiBadge && hasCoverageBadge
    };
  }
}
