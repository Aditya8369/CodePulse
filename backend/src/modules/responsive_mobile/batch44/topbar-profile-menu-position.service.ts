export interface MenuPositionResult {
  alignment: 'right' | 'full-width' | 'center';
  topOffsetPx: number;
  menuClass: string;
}

export class TopbarProfileMenuPositionService {
  public calculateMenuPosition(
    viewportWidth: number,
    headerHeightPx: number = 64
  ): MenuPositionResult {
    const isMobile = viewportWidth < 640;

    return {
      alignment: isMobile ? 'full-width' : 'right',
      topOffsetPx: headerHeightPx + 4,
      menuClass: isMobile
        ? 'fixed inset-x-2 top-16 z-50 rounded-lg border bg-popover shadow-xl p-2'
        : 'absolute right-0 top-full mt-2 w-56 rounded-md border bg-popover shadow-md p-1'
    };
  }
}
