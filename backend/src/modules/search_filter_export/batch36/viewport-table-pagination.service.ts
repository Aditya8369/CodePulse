export class ViewportTablePaginationService {
  getResponsivePaginationConfig(viewportWidth: number, totalItems: number) {
    const isMobile = viewportWidth < 640;
    return {
      isMobile,
      visiblePageNumbers: isMobile ? 3 : 7,
      showPageSizeDropdown: true,
      dropdownPlacement: isMobile ? 'bottom-sheet' as const : 'inline-menu' as const,
      touchTargetMinPx: isMobile ? 48 : 36
    };
  }
}
