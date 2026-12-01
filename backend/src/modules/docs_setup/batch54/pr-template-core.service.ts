export interface PrTemplateCoreResult {
  hasNsocTag: boolean;
  hasChecklist: boolean;
  isValid: boolean;
}

export class PrTemplateCoreService {
  public verifyPrTemplateCore(markdown: string): PrTemplateCoreResult {
    const hasNsocTag = markdown.includes("Closes #") || markdown.includes("NSoC");
    const hasChecklist = markdown.includes("- [ ]") || markdown.includes("- [x]");
    return {
      hasNsocTag,
      hasChecklist,
      isValid: hasNsocTag && hasChecklist
    };
  }
}
