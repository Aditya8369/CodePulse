export interface ScrollbarTokens {
  thumbColor: string;
  trackColor: string;
  borderColor: string;
}

export class TableOverflowDarkContrastService {
  public getScrollThumbTokens(isHighContrast: boolean = false): ScrollbarTokens {
    if (isHighContrast) {
      return {
        thumbColor: '#ffffff',
        trackColor: '#000000',
        borderColor: '#ffffff'
      };
    }
    return {
      thumbColor: '#3f3f46',
      trackColor: '#18181b',
      borderColor: '#27272a'
    };
  }
}
