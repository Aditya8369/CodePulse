export interface ScrollEffectsResult {
  classes: string;
  hasBlur: boolean;
}

export class TopbarScrollEffectsService {
  public getScrollEffectClasses(scrollY: number): ScrollEffectsResult {
    const active = scrollY > 0;
    return {
      classes: active ? 'backdrop-blur-md bg-background/80 border-b border-border shadow-sm' : 'bg-background border-transparent',
      hasBlur: active
    };
  }
}
