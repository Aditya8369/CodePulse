export interface DrawerNavResult {
  isOpen: boolean;
  returnFocusToTrigger: boolean;
  ariaHidden: boolean;
}

export class DrawerA11yNavigationService {
  public handleNavChange(
    prevRoute: string,
    nextRoute: string,
    isOpen: boolean
  ): DrawerNavResult {
    const didRoute = prevRoute !== nextRoute;
    const shouldClose = isOpen && didRoute;

    return {
      isOpen: shouldClose ? false : isOpen,
      returnFocusToTrigger: shouldClose,
      ariaHidden: shouldClose ? true : !isOpen
    };
  }
}
