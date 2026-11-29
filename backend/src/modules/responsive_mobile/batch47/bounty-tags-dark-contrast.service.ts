export interface TagContrastTokens {
  border: string;
  background: string;
  textColor: string;
}

export class BountyTagsDarkContrastService {
  public getTagPillStyles(isHighContrast: boolean = false): TagContrastTokens {
    if (isHighContrast) {
      return {
        border: '1px solid #ffffff',
        background: '#000000',
        textColor: '#ffffff'
      };
    }
    return {
      border: '1px solid #27272a',
      background: '#18181b',
      textColor: '#e4e4e7'
    };
  }
}
