export interface NavDarkLinkProps {
  href: string;
  "aria-current"?: "page";
  className: string;
}

export class NavCurrentDarkService {
  public getNavDarkProps(href: string, active: boolean): NavDarkLinkProps {
    return {
      href,
      ...(active ? { "aria-current": "page" } : {}),
      className: active
        ? "dark:bg-zinc-800 dark:text-zinc-100 font-medium"
        : "dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/50"
    };
  }
}
