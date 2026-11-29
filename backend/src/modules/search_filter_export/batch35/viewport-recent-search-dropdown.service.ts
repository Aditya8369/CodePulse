export class ViewportRecentSearchDropdownService {
  getDropdownDimensions(viewportWidth: number) {
    const isMobile = viewportWidth < 640;
    return {
      isMobile,
      maxHeightPx: isMobile ? 320 : 260,
      itemHeightPx: isMobile ? 48 : 36,
      renderBackdrop: isMobile,
      fullWidthMobile: isMobile
    };
  }
}
