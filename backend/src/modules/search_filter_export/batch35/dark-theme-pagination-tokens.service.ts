export class DarkThemePaginationTokensService {
  getSelectMenuTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#000000',
        text: '#ffffff',
        border: '2px solid #ffffff',
        selectedOptionBg: '#ffffff',
        selectedOptionText: '#000000',
        contrastRatio: 21.0
      };
    }
    return {
      bg: '#0f172a',
      text: '#f8fafc',
      border: '1px solid #334155',
      selectedOptionBg: '#1e293b',
      selectedOptionText: '#38bdf8',
      contrastRatio: 12.8
    };
  }
}
