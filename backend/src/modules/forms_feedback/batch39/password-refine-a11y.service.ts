export class PasswordRefineA11yService {
  getLiveErrorAnnouncement(errorText?: string) {
    return {
      'role': 'alert',
      'aria-live': 'assertive' as const,
      'aria-atomic': true,
      text: errorText || ''
    };
  }
}
