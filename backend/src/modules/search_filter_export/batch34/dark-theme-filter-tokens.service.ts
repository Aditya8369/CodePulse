export class DarkThemeFilterTokensService {
  getClearButtonThemeTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#000000',
        text: '#ffffff',
        border: '2px solid #ffffff',
        focusOutline: '3px solid #facc15',
        contrastRatio: 21.0
      };
    }
    return {
      bg: '#1e293b',
      text: '#f8fafc',
      border: '1px solid #334155',
      focusOutline: '2px solid #38bdf8',
      contrastRatio: 12.5
    };
  }
}
