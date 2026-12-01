export interface SkipLinkProps {
  href: string;
  className: string;
  text: string;
}

export class SkipToContentService {
  public getSkipLinkProps(targetId = "main-content"): SkipLinkProps {
    return {
      href: `#${targetId}`,
      className: "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:shadow-md",
      text: "Skip to main content"
    };
  }
}
