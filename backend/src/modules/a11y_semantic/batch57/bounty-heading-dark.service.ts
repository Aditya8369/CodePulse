export interface BountyHeadingDarkProps {
  tag: "h3";
  className: string;
  title: string;
}

export class BountyHeadingDarkService {
  public getHeadingDarkProps(title: string): BountyHeadingDarkProps {
    return {
      tag: "h3",
      className: "text-base font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight",
      title: title.trim()
    };
  }
}
