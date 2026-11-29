export class PhoneInputA11yService {
  getInputAriaAttributes(isValid: boolean, hasInput: boolean) {
    return {
      'type': 'tel',
      'autoComplete': 'tel',
      'aria-label': 'International telephone number with country code',
      'aria-invalid': hasInput && !isValid,
      'aria-describedby': 'phone-format-hint'
    };
  }
}
