export interface TabsListProps {
  role: string;
  "aria-orientation": "horizontal" | "vertical";
}

export class TabsKeyboardNavService {
  public getTabsListProps(orientation: "horizontal" | "vertical" = "horizontal"): TabsListProps {
    return {
      role: "tablist",
      "aria-orientation": orientation
    };
  }

  public getNextTabIndex(currentIndex: number, totalTabs: number, direction: "next" | "prev"): number {
    if (totalTabs <= 0) return 0;
    if (direction === "next") {
      return (currentIndex + 1) % totalTabs;
    } else {
      return (currentIndex - 1 + totalTabs) % totalTabs;
    }
  }
}
