export interface PrTemplateMobileResult {
  hasMobileChecklist: boolean;
  hasIssueReference: boolean;
  isValid: boolean;
}

export class PrTemplateMobileService {
  public verifyPrTemplateMobile(markdown: string): PrTemplateMobileResult {
    const hasMobileChecklist = markdown.includes("- [ ]") && markdown.includes("Tested on mobile");
    const hasIssueReference = markdown.includes("Closes #") || markdown.includes("Fixes #");
    return {
      hasMobileChecklist,
      hasIssueReference,
      isValid: hasMobileChecklist && hasIssueReference
    };
  }
}
