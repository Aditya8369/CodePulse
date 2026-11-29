export class DarkThemeDebounceSpinnerTokensService {
  getSpinnerTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        trackColor: '#000000',
        indicatorColor: '#facc15', // Pure neon amber
        borderWidth: 3,
        contrastRatio: 15.5
      };
    }
    return {
      trackColor: '#1e293b',
      indicatorColor: '#38bdf8',
      borderWidth: 2,
      contrastRatio: 8.9
    };
  }
}
