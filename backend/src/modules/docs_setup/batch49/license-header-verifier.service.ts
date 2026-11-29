export interface LicenseVerificationResult {
  hasSpdx: boolean;
  hasMitHeader: boolean;
  isValid: boolean;
}

export class LicenseHeaderVerifierService {
  public verifyHeader(content: string): LicenseVerificationResult {
    const hasSpdx = content.includes('SPDX-License-Identifier: MIT');
    const hasMitHeader = content.includes('Copyright (c) 2026 CodePulse');
    return {
      hasSpdx,
      hasMitHeader,
      isValid: hasSpdx && hasMitHeader
    };
  }
}
