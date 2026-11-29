export interface ContributingA11yResult {
  hasSemanticHeadings: boolean;
}

export class ContributingA11yService {
  public verifyContributingA11y(markdown: string): ContributingA11yResult {
    const hasH1 = markdown.includes('# ');
    const hasH2 = markdown.includes('## ');
    return {
      hasSemanticHeadings: hasH1 && hasH2
    };
  }
}
