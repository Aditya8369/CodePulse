export class ToastNotificationA11yService {
  getToastAriaAttributes(type: 'success' | 'error' | 'warning' | 'info') {
    const isError = type === 'error';
    return {
      'role': isError ? 'alert' : 'status',
      'aria-live': isError ? ('assertive' as const) : ('polite' as const),
      'aria-atomic': true
    };
  }
}
