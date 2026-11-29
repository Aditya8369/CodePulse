export interface MobileScrollLayout {
  isMobile: boolean;
  headerHeightPx: number;
  shadowClass: string;
}

export class TopbarMobileScrollService {
  public getMobileScrollLayout(scrollY: number, viewportWidth: number): MobileScrollLayout {
    const isMobile = viewportWidth < 640;
    const isScrolled = scrollY > 20;

    return {
      isMobile,
      headerHeightPx: isMobile ? 56 : 64,
      shadowClass: isScrolled ? 'shadow-sm backdrop-blur-md' : 'shadow-none'
    };
  }
}
