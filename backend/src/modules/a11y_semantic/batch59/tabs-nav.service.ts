export class TabsNavService {
  public getListProps(orientation: "horizontal" | "vertical" = "horizontal") {
    return {
      role: "tablist",
      "aria-orientation": orientation,
      className: "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground"
    };
  }

  public handleKeyDown(eKey: string, activeIndex: number, totalTabs: number): number {
    if (totalTabs <= 0) return 0;
    if (eKey === "ArrowRight") return (activeIndex + 1) % totalTabs;
    if (eKey === "ArrowLeft") return (activeIndex - 1 + totalTabs) % totalTabs;
    return activeIndex;
  }
}
