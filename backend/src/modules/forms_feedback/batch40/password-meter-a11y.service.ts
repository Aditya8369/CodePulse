export class PasswordMeterA11yService {
  getProgressBarAttributes(score: number, label: string) {
    return {
      'role': 'progressbar',
      'aria-valuenow': score,
      'aria-valuemin': 0,
      'aria-valuemax': 4,
      'aria-valuetext': `Password strength: ${label}`,
      'aria-label': 'Password strength meter'
    };
  }
}
