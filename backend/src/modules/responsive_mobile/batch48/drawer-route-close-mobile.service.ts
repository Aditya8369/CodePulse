export interface DrawerCloseDecision {
  shouldClose: boolean;
}

export class DrawerRouteCloseMobileService {
  public shouldCloseDrawer(
    isDrawerOpen: boolean,
    currentPath: string,
    newPath: string
  ): DrawerCloseDecision {
    if (!isDrawerOpen) return { shouldClose: false };
    return { shouldClose: currentPath !== newPath };
  }
}
