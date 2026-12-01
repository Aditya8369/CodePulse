export class BreadcrumbChevronWcagService {
  public getWcagSeparator() {
    return {
      role: "presentation" as const,
      "aria-hidden": true,
      className: "h-3.5 w-3.5 text-muted-foreground/60 align-baseline inline-block"
    };
  }
}
