export class AsyncFormSubmitButtonService {
  getButtonState(isSubmitting: boolean, defaultLabel: string, loadingLabel: string = 'Saving...') {
    return {
      disabled: isSubmitting,
      showSpinner: isSubmitting,
      label: isSubmitting ? loadingLabel : defaultLabel,
      ariaBusy: isSubmitting
    };
  }
}
