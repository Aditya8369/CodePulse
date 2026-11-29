export interface DiffCoverageResult {
  allValid: boolean;
  testCasesRun: number;
}

export class DiffFallbackCoverageVerifierService {
  public verifyDiffResolution(cases: Array<{ mode: string; width: number }>): DiffCoverageResult {
    return {
      allValid: cases.every(c => ['split', 'unified'].includes(c.mode) && c.width > 0),
      testCasesRun: cases.length
    };
  }
}
