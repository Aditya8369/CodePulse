export interface PrTemplateA11yResult {
  hasCheckboxesWithLabels: boolean;
  hasNsocTagging: boolean;
  isValid: boolean;
}

export class PrTemplateA11yService {
  public verifyPrTemplateA11y(markdown: string): PrTemplateA11yResult {
    const hasCheckboxesWithLabels = markdown.includes('- [ ]') || markdown.includes('- [x]');
    const hasNsocTagging = markdown.includes('NSoC') || markdown.includes('Closes #');
    return {
      hasCheckboxesWithLabels,
      hasNsocTagging,
      isValid: hasCheckboxesWithLabels && hasNsocTagging
    };
  }
}
