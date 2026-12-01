export interface TabItem {
  id: string;
  label: string;
}

export class TabsNavMobileService {
  public getNextTabIndex(currentIndex: number, direction: "ArrowLeft" | "ArrowRight", total: number): number {
    if (total <= 0) return 0;
    if (direction === "ArrowRight") {
      return (currentIndex + 1) % total;
    }
    return (currentIndex - 1 + total) % total;
  }

  public getTabProps(tab: TabItem, selected: boolean) {
    return {
      role: "tab",
      "aria-selected": selected,
      "aria-controls": `panel-${tab.id}`,
      tabIndex: selected ? 0 : -1,
      className: `px-4 py-2.5 text-sm font-medium touch-manipulation ${selected ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`
    };
  }
}
