export class BioCountdownA11yService {
  getCountdownAriaAttributes(remaining: number, maxLimit: number) {
    return {
      'id': 'bio-char-counter',
      'aria-live': 'polite' as const,
      'aria-atomic': true,
      text: remaining >= 0 ? `${remaining} characters remaining of ${maxLimit}` : `${Math.abs(remaining)} characters over the ${maxLimit} limit`
    };
  }
}
