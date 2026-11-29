export interface MobileSubmitButtonState {
  isDisabled: boolean;
  minHeightPx: number;
  buttonClass: string;
  showSpinner: boolean;
}

export class SubmitButtonMobileViewportService {
  public getMobileButtonState(
    isSubmitting: boolean,
    viewportWidth: number
  ): MobileSubmitButtonState {
    const isMobile = viewportWidth < 640;

    return {
      isDisabled: isSubmitting,
      minHeightPx: isMobile ? 48 : 40,
      buttonClass: isMobile
        ? 'w-full py-3 px-4 font-semibold text-base touch-manipulation'
        : 'py-2 px-4 text-sm font-medium',
      showSpinner: isSubmitting
    };
  }
}
