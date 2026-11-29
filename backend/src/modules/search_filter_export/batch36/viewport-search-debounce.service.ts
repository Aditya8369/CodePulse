export class ViewportSearchDebounceService {
  calculateViewportDebounceDelay(viewportWidth: number, isSoftwareKeyboardOpen: boolean): number {
    const isMobile = viewportWidth < 640;
    if (isMobile && isSoftwareKeyboardOpen) {
      return 450; // Higher buffer during virtual typing to prevent frame drops
    }
    if (isMobile) {
      return 350;
    }
    return 300;
  }
}
