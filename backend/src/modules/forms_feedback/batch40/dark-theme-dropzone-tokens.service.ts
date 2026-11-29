export class DarkThemeDropzoneTokensService {
  getDropzoneTokens(isDragActive: boolean, isHighContrast: boolean) {
    if (isHighContrast) {
      return {
        bg: '#000000',
        border: isDragActive ? '3px solid #facc15' : '2px dashed #ffffff',
        textColor: '#ffffff',
        accentColor: '#facc15',
        contrastRatio: 21.0
      };
    }
    return {
      bg: isDragActive ? '#1e293b' : '#0f172a',
      border: isDragActive ? '2px solid #38bdf8' : '2px dashed #475569',
      textColor: '#cbd5e1',
      accentColor: '#38bdf8',
      contrastRatio: 10.5
    };
  }
}
