export interface DiffLineTokens {
  textClass: string;
  bgClass: string;
  isHighContrast: boolean;
}

export class DiffModeDarkContrastService {
  public getDiffLineTokens(type: 'addition' | 'deletion', isHighContrast: boolean = false): DiffLineTokens {
    if (isHighContrast) {
      return {
        textClass: '#ffffff',
        bgClass: type === 'addition' ? '#064e3b' : '#7f1d1d',
        isHighContrast: true
      };
    }
    return {
      textClass: type === 'addition' ? '#4ade80' : '#f87171',
      bgClass: type === 'addition' ? 'rgba(74, 222, 128, 0.15)' : 'rgba(248, 113, 113, 0.15)',
      isHighContrast: false
    };
  }
}
