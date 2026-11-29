export interface PrTemplateResult {
  hasClosesIssueTag: boolean;
  hasChecklist: boolean;
  isValid: boolean;
}

export class PrTemplateVerifierService {
  public verifyPrTemplate(markdown: string): PrTemplateResult {
    const hasClosesIssueTag = markdown.includes('Closes #') || markdown.includes('Fixes #');
    const hasChecklist = markdown.includes('[ ]') || markdown.includes('[x]');
    return {
      hasClosesIssueTag,
      hasChecklist,
      isValid: hasClosesIssueTag && hasChecklist
    };
  }
}
