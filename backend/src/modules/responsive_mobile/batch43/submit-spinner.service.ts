export interface SubmitState {
  isDisabled: boolean;
  showSpinner: boolean;
  buttonLabel: string;
}

export class SubmitSpinnerService {
  public getSubmitState(
    isSubmitting: boolean,
    defaultLabel: string = 'Save Changes',
    loadingLabel: string = 'Saving...'
  ): SubmitState {
    return {
      isDisabled: isSubmitting,
      showSpinner: isSubmitting,
      buttonLabel: isSubmitting ? loadingLabel : defaultLabel
    };
  }
}
