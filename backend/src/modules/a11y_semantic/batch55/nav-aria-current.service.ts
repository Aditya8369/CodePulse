export interface NavLinkProps {
  href: string;
  "aria-current"?: "page";
  className: string;
}

export class NavAriaCurrentService {
  public getNavLinkProps(itemHref: string, currentPath: string): NavLinkProps {
    const isActive = itemHref === currentPath || (itemHref !== "/" && currentPath.startsWith(itemHref));
    return {
      href: itemHref,
      ...(isActive ? { "aria-current": "page" } : {}),
      className: isActive ? "nav-link active font-medium text-primary" : "nav-link text-muted-foreground"
    };
  }
}
