export interface BountyHeadingProps {
  headingTag: "h3";
  role?: string;
  isSemantic: boolean;
}

export class BountyHeadingWcagService {
  public getBountyHeadingProps(): BountyHeadingProps {
    return {
      headingTag: "h3",
      isSemantic: true
    };
  }
}
