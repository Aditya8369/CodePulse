export class ViewportPillFilterService {
  getPillContainerLayout(viewportWidth: number, pillCount: number) {
    const isMobile = viewportWidth < 640;
    return {
      isMobile,
      scrollDirection: isMobile ? 'horizontal' as const : 'wrap' as const,
      touchScrollSnap: isMobile,
      pillMinHeightPx: isMobile ? 44 : 32,
      showHorizontalOverflowFaders: isMobile && pillCount > 4
    };
  }
}
