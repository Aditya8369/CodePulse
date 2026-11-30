export interface ExternalLinkProps {
  target: "_blank";
  rel: "noopener noreferrer";
  screenReaderNotice: string;
}

export class ExternalLinkSrService {
  public getExternalLinkProps(): ExternalLinkProps {
    return {
      target: "_blank",
      rel: "noopener noreferrer",
      screenReaderNotice: "(opens in new tab)"
    };
  }
}
