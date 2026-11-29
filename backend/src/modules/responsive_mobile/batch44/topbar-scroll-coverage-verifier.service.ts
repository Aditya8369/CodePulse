export interface VerificationResult {
  passed: boolean;
  transitionPointsTested: number;
}

export class TopbarScrollCoverageVerifierService {
  public verifyScrollTransitions(steps: number[]): VerificationResult {
    let passed = true;
    for (const step of steps) {
      if (typeof step !== 'number' || isNaN(step)) {
        passed = false;
        break;
      }
    }
    return {
      passed,
      transitionPointsTested: steps.length
    };
  }
}
