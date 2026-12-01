export interface SetupPrereqA11yResult {
  hasSemanticPrereqList: boolean;
  hasNodePnpmSpec: boolean;
  isValid: boolean;
}

export class SetupPrereqA11yService {
  public verifySetupPrereqA11y(markdown: string): SetupPrereqA11yResult {
    const hasSemanticPrereqList = markdown.includes('### Prerequisites') || markdown.includes('## Prerequisites');
    const hasNodePnpmSpec = markdown.includes('Node 22') && markdown.includes('pnpm');
    return {
      hasSemanticPrereqList,
      hasNodePnpmSpec,
      isValid: hasSemanticPrereqList && hasNodePnpmSpec
    };
  }
}
