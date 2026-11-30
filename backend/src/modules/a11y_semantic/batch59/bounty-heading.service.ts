export class BountyHeadingService {
  public getHeadingTag(): "h3" {
    return "h3";
  }

  public getHeadingProps(bountyId: string) {
    return {
      id: `bounty-card-title-${bountyId}`,
      className: "text-lg font-semibold tracking-tight text-card-foreground hover:text-primary transition-colors"
    };
  }
}
