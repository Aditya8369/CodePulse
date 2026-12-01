export class NavCurrentService {
  public getNavContainerProps() {
    return {
      role: "navigation",
      "aria-label": "Main Sidebar"
    };
  }

  public getLinkAria(pathname: string, targetPath: string) {
    return {
      "aria-current": pathname === targetPath ? ("page" as const) : undefined
    };
  }
}
