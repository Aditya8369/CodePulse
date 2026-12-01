export class ThemeToggleService {
  public getToggleProps(currentTheme: "light" | "dark") {
    const isDark = currentTheme === "dark";
    return {
      type: "button" as const,
      "aria-label": isDark ? "Activate light mode" : "Activate dark mode",
      "aria-pressed": isDark,
      className: "relative inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    };
  }
}
