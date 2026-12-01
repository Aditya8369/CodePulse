export interface TabsWcagProps {
  role: string;
  "aria-orientation": "horizontal" | "vertical";
  isWcagCompliant: boolean;
}

export class TabsNavWcagService {
  public validateTabsWcag(props: Record<string, any>): TabsWcagProps {
    const hasRole = props.role === "tablist";
    const orientation = props["aria-orientation"] === "vertical" ? "vertical" : "horizontal";
    return {
      role: "tablist",
      "aria-orientation": orientation,
      isWcagCompliant: hasRole
    };
  }
}
