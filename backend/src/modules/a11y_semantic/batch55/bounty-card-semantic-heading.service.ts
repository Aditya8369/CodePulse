export interface CardHeaderSemanticProps {
  tag: "h3";
  className: string;
  title: string;
}

export class BountyCardSemanticHeadingService {
  public getHeadingProps(title: string): CardHeaderSemanticProps {
    return {
      tag: "h3",
      className: "text-lg font-semibold tracking-tight text-foreground",
      title: title.trim()
    };
  }
}
