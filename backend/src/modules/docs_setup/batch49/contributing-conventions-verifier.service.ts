export interface ContributingVerificationResult {
  hasBranchConventions: boolean;
  hasCommitConventions: boolean;
  isValid: boolean;
}

export class ContributingConventionsVerifierService {
  public verifyContributingGuide(content: string): ContributingVerificationResult {
    const hasBranchConventions = content.includes('feat/') && content.includes('fix/');
    const hasCommitConventions = content.includes('Conventional Commits') || content.includes('feat(');
    return {
      hasBranchConventions,
      hasCommitConventions,
      isValid: hasBranchConventions && hasCommitConventions
    };
  }
}
