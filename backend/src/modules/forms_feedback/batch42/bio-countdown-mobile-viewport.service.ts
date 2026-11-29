export interface MobileCountdownResult {
  remaining: number;
  isOverLimit: boolean;
  isWarning: boolean;
  counterClass: string;
  isCompactMode: boolean;
}

export class BioCountdownMobileViewportService {
  public getCountdownLayout(
    currentLength: number,
    maxLength: number = 250,
    viewportWidth: number
  ): MobileCountdownResult {
    const remaining = maxLength - currentLength;
    const isOverLimit = remaining < 0;
    const isWarning = !isOverLimit && remaining <= 25;
    const isMobile = viewportWidth < 640;

    let counterClass = 'text-xs text-muted-foreground';
    if (isOverLimit) {
      counterClass = 'text-xs font-semibold text-destructive';
    } else if (isWarning) {
      counterClass = 'text-xs font-medium text-amber-500';
    }

    if (isMobile) {
      counterClass += ' px-1 py-0.5 rounded bg-muted/40';
    }

    return {
      remaining,
      isOverLimit,
      isWarning,
      counterClass,
      isCompactMode: isMobile
    };
  }
}
