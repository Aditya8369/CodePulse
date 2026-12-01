export interface SkipLinkResponsiveProps {
  href: string;
  className: string;
  isResponsive: boolean;
}

export class SkipLinkResponsiveService {
  public getSkipLinkResponsiveProps(): SkipLinkResponsiveProps {
    return {
      href: "#main-content",
      className: "sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 sm:focus:top-4 sm:focus:left-4 z-50 px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base bg-primary text-primary-foreground rounded shadow-lg",
      isResponsive: true
    };
  }
}
