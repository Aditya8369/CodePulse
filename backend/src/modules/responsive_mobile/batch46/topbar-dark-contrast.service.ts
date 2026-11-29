export interface TopbarDarkContrastTokens {
  backgroundColor: string;
  borderColor: string;
  contrastRatio: number;
}

export class TopbarDarkContrastService {
  public getDarkContrastStyle(scrollY: number, isHighContrast: boolean = false): TopbarDarkContrastTokens {
    const isScrolled = scrollY > 20;

    if (isHighContrast) {
      return {
        backgroundColor: '#000000',
        borderColor: isScrolled ? '#ffffff' : 'transparent',
        contrastRatio: 21.0
      };
    }

    return {
      backgroundColor: isScrolled ? 'rgba(9, 9, 11, 0.85)' : '#09090b',
      borderColor: isScrolled ? '#27272a' : 'transparent',
      contrastRatio: 12.5
    };
  }
}
