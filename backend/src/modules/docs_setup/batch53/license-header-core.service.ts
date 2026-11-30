export interface LicenseHeaderCoreResult {
  hasMitLicense: boolean;
  hasCopyrightYear: boolean;
  isValid: boolean;
}

export class LicenseHeaderCoreService {
  public verifyLicenseHeaderCore(content: string): LicenseHeaderCoreResult {
    const hasMitLicense = content.includes("MIT License") || content.includes("SPDX-License-Identifier: MIT");
    const hasCopyrightYear = content.includes("Copyright (c)") || content.includes("2026");
    return {
      hasMitLicense,
      hasCopyrightYear,
      isValid: hasMitLicense && hasCopyrightYear
    };
  }
}
