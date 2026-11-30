export interface ExternalLinkDarkProps {
  target: string;
  rel: string;
  noticeClass: string;
  noticeText: string;
}

export class ExternalLinkDarkService {
  public getExternalLinkDarkProps(): ExternalLinkDarkProps {
    return {
      target: "_blank",
      rel: "noopener noreferrer",
      noticeClass: "sr-only dark:text-zinc-300",
      noticeText: "(opens in a new window)"
    };
  }
}
