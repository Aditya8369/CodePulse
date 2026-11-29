export class DarkThemeSearchDropdownTokensService {
  getItemTokens(isHovered: boolean, isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: isHovered ? '#ffffff' : '#000000',
        text: isHovered ? '#000000' : '#ffffff',
        borderBottom: '1px solid #ffffff',
        contrastRatio: 21.0
      };
    }
    return {
      bg: isHovered ? '#334155' : '#1e293b',
      text: '#f8fafc',
      borderBottom: '1px solid #475569',
      contrastRatio: 11.2
    };
  }
}
