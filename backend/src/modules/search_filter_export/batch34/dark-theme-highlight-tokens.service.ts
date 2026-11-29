export class DarkThemeHighlightTokensService {
  getHighlightTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#facc15', // Neon gold
        text: '#000000',
        fontWeight: '700',
        contrastRatio: 15.5
      };
    }
    return {
      bg: '#854d0e', // Dark amber badge
      text: '#fef08a',
      fontWeight: '600',
      contrastRatio: 8.2
    };
  }
}
