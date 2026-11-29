export interface DrawerStateResult {
  isOpen: boolean;
  didAutoClose: boolean;
}

export class AutoCloseMobileDrawerService {
  public handleRouteChange(
    previousRoute: string,
    nextRoute: string,
    isDrawerOpen: boolean
  ): DrawerStateResult {
    if (isDrawerOpen && previousRoute !== nextRoute) {
      return {
        isOpen: false,
        didAutoClose: true
      };
    }

    return {
      isOpen: isDrawerOpen,
      didAutoClose: false
    };
  }
}
