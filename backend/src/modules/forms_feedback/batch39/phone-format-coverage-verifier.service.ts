export class PhoneFormatCoverageVerifierService {
  verifyFormatIntegrity(formatted: string): boolean {
    // Expected pattern: +CC (AAA) BBB-CCCC
    const regex = /^\+\d+\s\(\d{3}\)\s\d{3}-\d{4}$/;
    return regex.test(formatted);
  }
}
