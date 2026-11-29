export class AsyncSubmitCoverageVerifierService {
  verifyDisabledStateConsistency(isSubmitting: boolean, buttonDisabled: boolean, spinnerVisible: boolean): boolean {
    return isSubmitting === buttonDisabled && isSubmitting === spinnerVisible;
  }
}
