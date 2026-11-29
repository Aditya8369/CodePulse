export interface ScrollWrapperResult {
  classes: string;
  hasTouchPan: boolean;
}

export class TableOverflowMobileWrapperService {
  public getScrollContainerClasses(viewportWidth: number): ScrollWrapperResult {
    const isMobile = viewportWidth < 768;
    return {
      classes: isMobile ? 'w-full overflow-x-auto touch-pan-x pb-2' : 'w-full overflow-x-auto',
      hasTouchPan: isMobile
    };
  }
}
