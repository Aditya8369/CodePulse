export interface LicenseCommentA11y {
  isPlainAsciiReadable: boolean;
}

export class LicenseHeaderA11yService {
  public verifyLicenseComments(content: string): LicenseCommentA11y {
    return {
      isPlainAsciiReadable: content.includes('Copyright') && content.includes('MIT')
    };
  }
}
