export class SubmitButtonA11yService {
  getButtonAttributes(isSubmitting: boolean) {
    return {
      'role': 'button',
      'aria-busy': isSubmitting,
      'aria-disabled': isSubmitting,
      'aria-live': 'polite' as const
    };
  }
}
