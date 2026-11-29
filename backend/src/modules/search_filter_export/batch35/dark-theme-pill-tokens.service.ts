export class DarkThemePillTokensService {
  getPillTokens(isSelected: boolean, isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: isSelected ? '#ffffff' : '#000000',
        text: isSelected ? '#000000' : '#ffffff',
        border: '2px solid #ffffff',
        fontWeight: isSelected ? '700' : '500',
        contrastRatio: 21.0
      };
    }
    return {
      bg: isSelected ? '#2563eb' : '#1e293b',
      text: '#ffffff',
      border: isSelected ? '1px solid #60a5fa' : '1px solid #334155',
      fontWeight: '500',
      contrastRatio: 8.5
    };
  }
}
