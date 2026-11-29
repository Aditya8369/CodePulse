export interface ShieldsVerificationResult {
  hasCiBadge: boolean;
  hasCoverageBadge: boolean;
  isValid: boolean;
}

export class ReadmeShieldsVerifierService {
  public verifyShieldsBadges(markdown: string): ShieldsVerificationResult {
    const hasCiBadge = markdown.includes('img.shields.io') && markdown.includes('workflow/status');
    const hasCoverageBadge = markdown.includes('img.shields.io') && markdown.includes('coverage');
    return {
      hasCiBadge,
      hasCoverageBadge,
      isValid: hasCiBadge && hasCoverageBadge
    };
  }
}
