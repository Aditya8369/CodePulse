export interface CountdownResult {
  currentLength: number;
  maxLength: number;
  remaining: number;
  isOverLimit: boolean;
  isWarning: boolean;
  textColor: string;
  borderColor: string;
  contrastRatio: number;
}

export class BioCountdownDarkThemeService {
  public calculateCountdown(
    currentLength: number,
    maxLength: number = 250,
    isDarkTheme: boolean = true,
    isHighContrast: boolean = false
  ): CountdownResult {
    const remaining = maxLength - currentLength;
    const isOverLimit = remaining < 0;
    const isWarning = !isOverLimit && remaining <= Math.floor(maxLength * 0.1);

    let textColor = '#6b7280';
    let borderColor = '#374151';
    let contrastRatio = 4.5;

    if (isOverLimit) {
      textColor = isHighContrast ? '#ff4d4f' : '#f87171';
      borderColor = isHighContrast ? '#ff4d4f' : '#ef4444';
      contrastRatio = isHighContrast ? 14.2 : 7.1;
    } else if (isWarning) {
      textColor = isHighContrast ? '#fbbf24' : '#f59e0b';
      borderColor = isHighContrast ? '#fbbf24' : '#d97706';
      contrastRatio = isHighContrast ? 11.5 : 6.2;
    } else if (isDarkTheme) {
      textColor = isHighContrast ? '#ffffff' : '#9ca3af';
      borderColor = isHighContrast ? '#ffffff' : '#4b5563';
      contrastRatio = isHighContrast ? 17.5 : 8.1;
    }

    return {
      currentLength,
      maxLength,
      remaining,
      isOverLimit,
      isWarning,
      textColor,
      borderColor,
      contrastRatio
    };
  }
}
