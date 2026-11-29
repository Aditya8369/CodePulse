export interface SlidingSheetResult {
  isSlidingSheet: boolean;
  cssTransform: string;
}

export class SpectatorChatSlidingSheetService {
  public getSheetState(viewportWidth: number, isExpanded: boolean): SlidingSheetResult {
    const isSmall = viewportWidth < 768;
    return {
      isSlidingSheet: isSmall,
      cssTransform: isSmall ? (isExpanded ? 'translate-y-0' : 'translate-y-full') : 'none'
    };
  }
}
