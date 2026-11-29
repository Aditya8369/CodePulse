export class DarkThemeCmdkTokensService {
  getModalTokens(isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        backdrop: 'rgba(0, 0, 0, 0.95)',
        containerBg: '#000000',
        containerBorder: '2px solid #ffffff',
        inputBg: '#000000',
        inputText: '#ffffff',
        activeItemBg: '#ffffff',
        activeItemText: '#000000',
        contrastRatio: 21.0
      };
    }
    return {
      backdrop: 'rgba(15, 23, 42, 0.8)',
      containerBg: '#1e293b',
      containerBorder: '1px solid #475569',
      inputBg: '#0f172a',
      inputText: '#f8fafc',
      activeItemBg: '#334155',
      activeItemText: '#38bdf8',
      contrastRatio: 11.5
    };
  }
}
