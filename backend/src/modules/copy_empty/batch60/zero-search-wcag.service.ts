export class ZeroSearchWcagService {
  public getClearButtonProps(filterTag: string) {
    return {
      type: "button" as const,
      "aria-label": `Remove filter: ${filterTag}`,
      className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring"
    };
  }
}
