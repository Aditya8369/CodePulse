export interface FabDarkContrastTokens {
  fabBg: string;
  fabColor: string;
  fabBorder: string;
  contrastRatio: number;
}

export class SubmitFabDarkContrastService {
  public getFabThemeTokens(isHighContrast: boolean = false): FabDarkContrastTokens {
    if (isHighContrast) {
      return {
        fabBg: '#facc15',
        fabColor: '#000000',
        fabBorder: '2px solid #ffffff',
        contrastRatio: 16.5
      };
    }

    return {
      fabBg: '#fafafa',
      fabColor: '#18181b',
      fabBorder: '1px solid #27272a',
      contrastRatio: 12.0
    };
  }
}
