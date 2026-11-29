export interface MetricContrastTokens {
  cardBorder: string;
  cardBg: string;
  trendPositive: string;
  trendNegative: string;
}

export class MetricGridDarkContrastService {
  public getCardThemeTokens(isHighContrast: boolean = false): MetricContrastTokens {
    if (isHighContrast) {
      return {
        cardBorder: '2px solid #ffffff',
        cardBg: '#000000',
        trendPositive: '#4ade80',
        trendNegative: '#f87171'
      };
    }
    return {
      cardBorder: '1px solid #27272a',
      cardBg: '#18181b',
      trendPositive: '#22c55e',
      trendNegative: '#ef4444'
    };
  }
}
