export class ComplexityMeterCoverageVerifierService {
  verifyScoreRange(score: number): boolean {
    return Number.isInteger(score) && score >= 0 && score <= 4;
  }
}
