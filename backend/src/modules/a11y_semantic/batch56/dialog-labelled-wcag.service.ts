export interface DialogWcagResult {
  hasAriaLabelledby: boolean;
  titleIdMatches: boolean;
  isWcagCompliant: boolean;
}

export class DialogLabelledWcagService {
  public validateDialogA11y(dialogAriaLabelledby: string, titleId: string): DialogWcagResult {
    const hasAriaLabelledby = dialogAriaLabelledby.length > 0;
    const titleIdMatches = dialogAriaLabelledby === titleId;
    return {
      hasAriaLabelledby,
      titleIdMatches,
      isWcagCompliant: hasAriaLabelledby && titleIdMatches
    };
  }
}
