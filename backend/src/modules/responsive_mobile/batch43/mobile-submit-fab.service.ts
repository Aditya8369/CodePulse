export interface FabLayoutResult {
  presentation: 'floating-action-button' | 'inline-button';
  cssClasses: string;
  ariaLabel: string;
}

export class MobileSubmitFabService {
  public resolveFabPosition(
    viewportWidth: number,
    hasActiveBottomNav: boolean = false
  ): FabLayoutResult {
    const isMobile = viewportWidth < 640;

    if (!isMobile) {
      return {
        presentation: 'inline-button',
        cssClasses: 'inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-4 py-2',
        ariaLabel: 'Submit Bounty'
      };
    }

    const bottomOffsetClass = hasActiveBottomNav ? 'bottom-20' : 'bottom-6';

    return {
      presentation: 'floating-action-button',
      cssClasses: `fixed ${bottomOffsetClass} right-6 z-50 h-14 w-14 rounded-full shadow-lg bg-primary text-primary-foreground flex items-center justify-center`,
      ariaLabel: 'Create new bounty'
    };
  }
}
