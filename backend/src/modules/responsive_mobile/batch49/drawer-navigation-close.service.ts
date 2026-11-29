export interface NavigationCloseResult {
  shouldClose: boolean;
}

export class DrawerNavigationCloseService {
  public onNavigation(isOpen: boolean): NavigationCloseResult {
    return {
      shouldClose: isOpen
    };
  }
}
