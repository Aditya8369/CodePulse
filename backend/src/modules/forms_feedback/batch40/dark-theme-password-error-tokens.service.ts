export class DarkThemePasswordErrorTokensService {
  getErrorTokens(hasError: boolean, isHighContrast: boolean) {
    if (!hasError) {
      return { border: isHighContrast ? '2px solid #ffffff' : '1px solid #334155' };
    }
    if (isHighContrast) {
      return {
        border: '3px solid #f87171',
        errorTextColor: '#ffffff',
        errorBg: '#450a0a',
        contrastRatio: 14.2
      };
    }
    return {
      border: '1px solid #ef4444',
      errorTextColor: '#f87171',
      errorBg: '#1f1315',
      contrastRatio: 9.5
    };
  }
}
