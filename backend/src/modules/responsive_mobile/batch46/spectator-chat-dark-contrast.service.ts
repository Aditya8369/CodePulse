export interface SheetDarkContrastTokens {
  borderTop: string;
  backgroundColor: string;
  contrastRatio: number;
}

export class SpectatorChatDarkContrastService {
  public getSheetThemeTokens(isHighContrast: boolean = false): SheetDarkContrastTokens {
    if (isHighContrast) {
      return {
        borderTop: '2px solid #ffffff',
        backgroundColor: '#000000',
        contrastRatio: 21.0
      };
    }

    return {
      borderTop: '1px solid #27272a',
      backgroundColor: '#09090b',
      contrastRatio: 12.0
    };
  }
}
