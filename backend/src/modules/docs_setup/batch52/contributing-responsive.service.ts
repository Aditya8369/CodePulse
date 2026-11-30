export interface ContributingResponsiveResult {
  hasResponsiveLists: boolean;
  hasGitBranchInstructions: boolean;
  isValid: boolean;
}

export class ContributingResponsiveService {
  public verifyContributingResponsive(markdown: string): ContributingResponsiveResult {
    const hasResponsiveLists = markdown.includes("feat/") || markdown.includes("fix/");
    const hasGitBranchInstructions = markdown.includes("git checkout -b") || markdown.includes("branch naming");
    return {
      hasResponsiveLists,
      hasGitBranchInstructions,
      isValid: hasResponsiveLists && hasGitBranchInstructions
    };
  }
}
