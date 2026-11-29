export interface GridVerificationResult {
  hasAllBreakpoints: boolean;
}

export class MetricGridCoverageVerifierService {
  public verifyGridBreakpoints(gridClass: string): GridVerificationResult {
    const hasSm = gridClass.includes('sm:grid-cols-2');
    const hasLg = gridClass.includes('lg:grid-cols-4');
    return {
      hasAllBreakpoints: hasSm && hasLg
    };
  }
}
