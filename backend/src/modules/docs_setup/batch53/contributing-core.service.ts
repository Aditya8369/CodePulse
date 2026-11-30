export interface ContributingCoreResult {
  hasConventionalCommits: boolean;
  hasBranchPrefixes: boolean;
  isValid: boolean;
}

export class ContributingCoreService {
  public verifyContributingCore(markdown: string): ContributingCoreResult {
    const hasConventionalCommits = markdown.includes("feat:") || markdown.includes("fix:") || markdown.includes("Conventional Commits");
    const hasBranchPrefixes = markdown.includes("feat/") && markdown.includes("fix/");
    return {
      hasConventionalCommits,
      hasBranchPrefixes,
      isValid: hasConventionalCommits && hasBranchPrefixes
    };
  }
}
