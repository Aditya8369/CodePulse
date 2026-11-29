export interface MobileToastResult {
  position: 'top-center' | 'bottom-center' | 'bottom-right';
  enableSwipeToDismiss: boolean;
  fullWidthBanner: boolean;
  toastClass: string;
}

export class ToastNotificationMobileViewportService {
  public getToastPosition(
    type: 'success' | 'error' | 'info',
    message: string,
    viewportWidth: number
  ): MobileToastResult {
    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

    return {
      position: isMobile ? 'top-center' : isTablet ? 'bottom-center' : 'bottom-right',
      enableSwipeToDismiss: true,
      fullWidthBanner: isMobile,
      toastClass: isMobile ? 'w-full max-w-sm mx-auto shadow-lg' : 'shadow-md rounded-md'
    };
  }
}
