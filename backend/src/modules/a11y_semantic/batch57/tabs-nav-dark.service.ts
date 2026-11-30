export interface TabsDarkProps {
  role: string;
  "aria-orientation": "horizontal" | "vertical";
  activeClass: string;
  inactiveClass: string;
}

export class TabsNavDarkService {
  public getTabsDarkProps(orientation: "horizontal" | "vertical" = "horizontal"): TabsDarkProps {
    return {
      role: "tablist",
      "aria-orientation": orientation,
      activeClass: "dark:bg-zinc-800 dark:text-zinc-50 dark:border-zinc-700 shadow-sm",
      inactiveClass: "dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900"
    };
  }
}
