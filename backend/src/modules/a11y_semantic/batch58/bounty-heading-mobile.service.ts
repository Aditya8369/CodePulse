export interface BountyHeadingConfig {
  tag: "h3";
  id: string;
  className: string;
  title: string;
}

export class BountyHeadingMobileService {
  public formatBountyHeading(bountyId: string, title: string): BountyHeadingConfig {
    return {
      tag: "h3",
      id: `bounty-title-${bountyId}`,
      className: "text-base sm:text-lg font-semibold tracking-tight text-foreground line-clamp-2",
      title
    };
  }
}
