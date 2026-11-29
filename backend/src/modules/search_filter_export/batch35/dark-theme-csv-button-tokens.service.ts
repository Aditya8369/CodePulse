export class DarkThemeCsvButtonTokensService {
  getButtonTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#000000',
        text: '#ffffff',
        border: '2px solid #ffffff',
        focusRing: '3px solid #facc15',
        hoverBg: '#ffffff',
        hoverText: '#000000',
        contrastRatio: 21.0
      };
    }
    return {
      bg: '#0f172a',
      text: '#38bdf8',
      border: '1px solid #0284c7',
      focusRing: '2px solid #38bdf8',
      hoverBg: '#1e293b',
      hoverText: '#7dd3fc',
      contrastRatio: 9.8
    };
  }
}
