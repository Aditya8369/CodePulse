export interface MenuContrastTokens {
  border: string;
  background: string;
  contrastRatio: number;
}

export class TopbarProfileDarkContrastService {
  public getDarkContrastMenuStyles(isHighContrast: boolean = false): MenuContrastTokens {
    if (isHighContrast) {
      return {
        border: '2px solid #ffffff',
        background: '#000000',
        contrastRatio: 21.0
      };
    }
    return {
      border: '1px solid #27272a',
      background: '#18181b',
      contrastRatio: 11.5
    };
  }
}
