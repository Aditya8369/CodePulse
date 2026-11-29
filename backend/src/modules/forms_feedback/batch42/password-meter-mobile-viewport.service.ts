export interface MobileMeterLayout {
  score: number;
  level: string;
  segmentLayout: 'horizontal-bars' | 'continuous-bar';
  barHeightPx: number;
}

export class PasswordMeterMobileViewportService {
  public getMobileMeterLayout(
    password: string,
    viewportWidth: number
  ): MobileMeterLayout {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    const isMobile = viewportWidth < 640;
    const levels = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Excellent'];

    return {
      score,
      level: levels[score],
      segmentLayout: isMobile ? 'horizontal-bars' : 'continuous-bar',
      barHeightPx: isMobile ? 6 : 4
    };
  }
}
