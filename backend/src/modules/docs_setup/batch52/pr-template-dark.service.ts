export interface PrTemplateDarkResult {
  hasContrastingChecklist: boolean;
  hasMandatoryNsocTag: boolean;
  isValid: boolean;
}

export class PrTemplateDarkService {
  public verifyPrTemplateDark(markdown: string): PrTemplateDarkResult {
    const hasContrastingChecklist = markdown.includes("- [ ]") && markdown.includes("100% test coverage");
    const hasMandatoryNsocTag = markdown.includes("Closes #") || markdown.includes("Fixes #");
    return {
      hasContrastingChecklist,
      hasMandatoryNsocTag,
      isValid: hasContrastingChecklist && hasMandatoryNsocTag
    };
  }
}
