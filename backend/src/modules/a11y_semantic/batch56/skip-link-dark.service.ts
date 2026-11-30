export interface SkipLinkDarkProps {
  href: string;
  label: string;
  className: string;
}

export class SkipLinkDarkService {
  public getSkipLinkDarkProps(): SkipLinkDarkProps {
    return {
      href: "#main-content",
      label: "Skip to main content",
      className: "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:border focus:border-border focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-ring dark:focus:bg-zinc-900 dark:focus:text-zinc-100 dark:focus:border-zinc-700"
    };
  }
}
