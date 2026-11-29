export class DarkThemeApiKeySelectTokensService {
  getSelectTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#000000',
        text: '#ffffff',
        border: '2px solid #ffffff',
        focusRing: '3px solid #facc15',
        contrastRatio: 21.0
      };
    }
    return {
      bg: '#0f172a',
      text: '#f8fafc',
      border: '1px solid #334155',
      focusRing: '2px solid #38bdf8',
      contrastRatio: 11.8
    };
  }
}
