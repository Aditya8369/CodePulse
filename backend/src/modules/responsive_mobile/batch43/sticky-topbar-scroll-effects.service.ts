export interface TopbarStyleResult {
  isScrolled: boolean;
  headerClasses: string;
  borderOpacity: number;
}

export class StickyTopbarScrollEffectsService {
  public getTopbarStyle(scrollY: number, thresholdPx: number = 20): TopbarStyleResult {
    const isScrolled = scrollY > thresholdPx;

    return {
      isScrolled,
      headerClasses: isScrolled
        ? 'sticky top-0 z-40 w-full backdrop-blur-md bg-background/80 border-b border-border/40 shadow-sm transition-all duration-200'
        : 'sticky top-0 z-40 w-full bg-background border-b border-transparent transition-all duration-200',
      borderOpacity: isScrolled ? 0.4 : 0
    };
  }
}
