export class ViewportFilterClearService {
  getResponsiveLayout(viewportWidth: number, hasActiveFilters: boolean) {
    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

    return {
      isMobile,
      isTablet,
      displayMode: !hasActiveFilters ? 'none' : isMobile ? 'sticky-bottom-bar' : 'inline-pill',
      minTouchHeightPx: isMobile ? 48 : 36,
      minTouchWidthPx: isMobile ? '100%' : 'auto',
      touchSafePadding: isMobile ? '12px 16px' : '6px 12px'
    };
  }
}
