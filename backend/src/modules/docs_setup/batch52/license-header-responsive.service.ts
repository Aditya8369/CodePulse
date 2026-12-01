export interface LicenseHeaderResponsiveResult {
  isNarrowViewportWrapped: boolean;
  hasSpdxIdentifier: boolean;
  isValid: boolean;
}

export class LicenseHeaderResponsiveService {
  public verifyLicenseHeaderResponsive(content: string, maxLineWidth: number = 80): LicenseHeaderResponsiveResult {
    const lines = content.split("\n");
    const isNarrowViewportWrapped = lines.every(line => line.length <= maxLineWidth);
    const hasSpdxIdentifier = content.includes("SPDX-License-Identifier: MIT");
    return {
      isNarrowViewportWrapped,
      hasSpdxIdentifier,
      isValid: isNarrowViewportWrapped && hasSpdxIdentifier
    };
  }
}
