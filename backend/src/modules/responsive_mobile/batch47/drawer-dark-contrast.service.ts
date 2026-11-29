export interface DrawerBackdropTokens {
  backdropBg: string;
  drawerBorder: string;
  drawerBg: string;
}

export class DrawerDarkContrastService {
  public getDrawerBackdropTokens(isHighContrast: boolean = false): DrawerBackdropTokens {
    if (isHighContrast) {
      return {
        backdropBg: 'rgba(0, 0, 0, 0.9)',
        drawerBorder: '2px solid #ffffff',
        drawerBg: '#000000'
      };
    }
    return {
      backdropBg: 'rgba(0, 0, 0, 0.6)',
      drawerBorder: '1px solid #27272a',
      drawerBg: '#18181b'
    };
  }
}
