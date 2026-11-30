export interface MobileNavLinkProps {
  href: string;
  "aria-current"?: "page";
  className: string;
}

export class NavCurrentMobileService {
  public getLinkProps(href: string, currentPath: string): MobileNavLinkProps {
    const isActive = href === currentPath;
    const base = "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors";
    if (isActive) {
      return {
        href,
        "aria-current": "page",
        className: `${base} bg-accent text-accent-foreground font-semibold`
      };
    }
    return {
      href,
      className: `${base} text-muted-foreground hover:bg-muted`
    };
  }
}
