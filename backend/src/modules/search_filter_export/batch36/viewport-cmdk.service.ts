export class ViewportCmdkService {
  getPaletteViewportDimensions(viewportWidth: number) {
    const isMobile = viewportWidth < 640;
    return {
      isMobile,
      modalWidth: isMobile ? '100vw' : '640px',
      modalHeight: isMobile ? '100vh' : 'auto',
      maxItemsVisible: isMobile ? 5 : 8,
      itemTouchPadding: isMobile ? '14px 16px' : '8px 12px'
    };
  }
}
