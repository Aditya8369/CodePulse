export class ApiKeyDurationCoverageVerifierService {
  verifyDurationDays(startDate: Date, endDate: Date | null, expectedDays: number | null): boolean {
    if (endDate === null) return expectedDays === null;
    if (expectedDays === null) return false;
    const diffMs = endDate.getTime() - startDate.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    return diffDays === expectedDays;
  }
}
