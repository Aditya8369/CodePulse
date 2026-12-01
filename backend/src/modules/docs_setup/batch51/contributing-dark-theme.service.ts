export interface ContributingDarkThemeResult {
  hasReadableCodeCallouts: boolean;
  hasConventionGuidelines: boolean;
  isValid: boolean;
}

export class ContributingDarkThemeService {
  public verifyContributingDark(markdown: string): ContributingDarkThemeResult {
    const hasReadableCodeCallouts = markdown.includes('`feat/`') || markdown.includes('`fix/`');
    const hasConventionGuidelines = markdown.includes('Branch Naming') && markdown.includes('Commit Message');
    return {
      hasReadableCodeCallouts,
      hasConventionGuidelines,
      isValid: hasReadableCodeCallouts && hasConventionGuidelines
    };
  }
}
