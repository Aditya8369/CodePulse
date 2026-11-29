export class DarkThemeUrlBadgeService {
  getFilterBadgeStyles(hasFilters: boolean, isHighContrast: boolean) {
    if (!hasFilters) return { display: 'none' };
    if (isHighContrast) {
      return {
        display: 'inline-flex',
        bg: '#000000',
        text: '#ffffff',
        border: '2px solid #facc15',
        contrastRatio: 21.0
      };
    }
    return {
      display: 'inline-flex',
      bg: '#0f172a',
      text: '#38bdf8',
      border: '1px solid #0284c7',
      contrastRatio: 9.4
    };
  }
}
