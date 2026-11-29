export class ViewportUrlStateSynchronizerService {
  debounceUrlUpdate(updateFn: () => void, isMobile: boolean): { delayMs: number } {
    // Mobile viewports require slightly longer debounce to prevent keyboard stutter
    const delayMs = isMobile ? 400 : 250;
    return { delayMs };
  }

  shouldPreserveHistoryOnBack(isMobileSheetOpen: boolean): boolean {
    // If mobile sheet/drawer is open, back button should close sheet rather than navigate URL
    return isMobileSheetOpen;
  }
}
