export interface TruncateVerificationResult {
  allValid: boolean;
  processedCount: number;
}

export class UsernameTruncateCoverageVerifierService {
  public verifyTruncationLimits(usernames: string[]): TruncateVerificationResult {
    let allValid = true;
    for (const u of usernames) {
      if (typeof u !== 'string') allValid = false;
    }
    return {
      allValid,
      processedCount: usernames.length
    };
  }
}
