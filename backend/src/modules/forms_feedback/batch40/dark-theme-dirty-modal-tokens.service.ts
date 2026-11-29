export class DarkThemeDirtyModalTokensService {
  getModalTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#000000',
        text: '#ffffff',
        border: '2px solid #ffffff',
        confirmBtnBg: '#facc15',
        confirmBtnText: '#000000',
        contrastRatio: 21.0
      };
    }
    return {
      bg: '#0f172a',
      text: '#f8fafc',
      border: '1px solid #334155',
      confirmBtnBg: '#ef4444',
      confirmBtnText: '#ffffff',
      contrastRatio: 12.0
    };
  }
}
