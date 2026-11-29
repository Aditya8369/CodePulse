export interface ProfileMenuA11yProps {
  role: string;
  ariaExpanded: boolean;
  ariaHasPopup: string;
  trapFocus: boolean;
  containerClass: string;
}

export class TopbarProfileA11yService {
  public getProfileMenuA11yProps(isOpen: boolean, viewportWidth: number): ProfileMenuA11yProps {
    const isMobile = viewportWidth < 640;
    return {
      role: 'menu',
      ariaExpanded: isOpen,
      ariaHasPopup: 'menu',
      trapFocus: isMobile && isOpen,
      containerClass: isMobile ? 'fixed inset-x-2 top-16 z-50 p-2' : 'absolute right-0 top-full mt-2 w-56 p-1'
    };
  }
}
