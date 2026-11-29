export interface CoverageResult {
  passed: boolean;
  viewportsCovered: number;
}

export class TopbarProfileCoverageVerifierService {
  public verifyOffsets(viewports: number[]): CoverageResult {
    return {
      passed: viewports.every(v => v > 0),
      viewportsCovered: viewports.length
    };
  }
}
