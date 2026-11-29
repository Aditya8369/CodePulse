export class DarkThemeSortHeaderTokensService {
  getHeaderTokens(isSorted: boolean, isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: isSorted ? '#ffffff' : '#000000',
        text: isSorted ? '#000000' : '#ffffff',
        arrowColor: isSorted ? '#000000' : '#facc15',
        borderBottom: '2px solid #ffffff',
        contrastRatio: 21.0
      };
    }
    return {
      bg: isSorted ? '#1e293b' : '#0f172a',
      text: isSorted ? '#38bdf8' : '#cbd5e1',
      arrowColor: '#38bdf8',
      borderBottom: '1px solid #334155',
      contrastRatio: 10.2
    };
  }
}
