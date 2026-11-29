export interface OffsetResult {
  rightOffsetPx: number;
  topOffsetPx: number;
  isFullWidthMobile: boolean;
}

export class TopbarProfileMobileOffsetService {
  public calculateOffset(viewportWidth: number): OffsetResult {
    const isMobile = viewportWidth < 640;
    return {
      rightOffsetPx: isMobile ? 8 : 16,
      topOffsetPx: isMobile ? 60 : 68,
      isFullWidthMobile: isMobile
    };
  }
}
