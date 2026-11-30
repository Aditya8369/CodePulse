export interface LicenseHeaderDarkThemeResult {
  hasHighContrastCommentBlock: boolean;
  hasMitHeader: boolean;
  isValid: boolean;
}

export class LicenseHeaderDarkThemeService {
  public verifyLicenseHeaderDark(content: string): LicenseHeaderDarkThemeResult {
    const hasHighContrastCommentBlock = content.startsWith('/**') || content.startsWith('/*') || content.startsWith('#');
    const hasMitHeader = content.includes('MIT License') || content.includes('SPDX-License-Identifier: MIT');
    return {
      hasHighContrastCommentBlock,
      hasMitHeader,
      isValid: hasHighContrastCommentBlock && hasMitHeader
    };
  }
}
