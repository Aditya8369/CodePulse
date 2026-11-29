export interface DirtyFormLayout {
  shouldShowModal: boolean;
  presentationType: 'bottom-sheet' | 'dialog';
  widthClass: string;
  paddingClass: string;
  hasTouchDismissGuard: boolean;
}

export class DirtyFormModalMobileService {
  public resolveDialogLayout(
    isDirty: boolean,
    viewportWidth: number
  ): DirtyFormLayout {
    if (!isDirty) {
      return {
        shouldShowModal: false,
        presentationType: 'dialog',
        widthClass: 'w-0',
        paddingClass: 'p-0',
        hasTouchDismissGuard: false
      };
    }

    const isMobile = viewportWidth < 640;
    const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

    return {
      shouldShowModal: true,
      presentationType: isMobile ? 'bottom-sheet' : 'dialog',
      widthClass: isMobile ? 'w-full max-w-full rounded-t-xl' : isTablet ? 'max-w-md rounded-lg' : 'max-w-lg rounded-xl',
      paddingClass: isMobile ? 'p-4 pb-8' : 'p-6',
      hasTouchDismissGuard: true
    };
  }
}
