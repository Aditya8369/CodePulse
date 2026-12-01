export class BreadcrumbChevronAlignService {
  public getSeparatorProps() {
    return {
      className: "inline-flex items-center justify-center align-middle h-4 w-4 text-muted-foreground select-none",
      "aria-hidden": true
    };
  }
}
