export class DebounceCoverageVerifierService {
  verifyTimingWindow(elapsedMs: number, targetDelayMs: number, toleranceMs: number = 50): boolean {
    return Math.abs(elapsedMs - targetDelayMs) <= toleranceMs;
  }
}
