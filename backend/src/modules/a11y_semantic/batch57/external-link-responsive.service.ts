export interface ExternalLinkResponsiveProps {
  target: string;
  rel: string;
  ariaLabel: string;
  iconClass: string;
}

export class ExternalLinkResponsiveService {
  public getResponsiveLinkProps(title: string): ExternalLinkResponsiveProps {
    return {
      target: "_blank",
      rel: "noopener noreferrer",
      ariaLabel: `${title} (opens in a new tab)`,
      iconClass: "inline-block ml-1 h-3.5 w-3.5 sm:h-4 sm:w-4 align-text-bottom text-muted-foreground"
    };
  }
}
