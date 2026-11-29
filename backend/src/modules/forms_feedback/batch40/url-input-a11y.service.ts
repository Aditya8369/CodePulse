export class UrlInputA11yService {
  getUrlInputAttributes(isValid: boolean, errorId?: string) {
    return {
      'type': 'url',
      'inputMode': 'url' as const,
      'aria-label': 'Portfolio or social profile website URL',
      'aria-invalid': !isValid,
      'aria-errormessage': !isValid && errorId ? errorId : undefined
    };
  }
}
