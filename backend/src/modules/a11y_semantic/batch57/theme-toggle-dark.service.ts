export interface ThemeToggleDarkProps {
  "aria-label": string;
  "aria-pressed": boolean;
  className: string;
}

export class ThemeToggleDarkService {
  public getToggleProps(isDark: boolean): ThemeToggleDarkProps {
    return {
      "aria-label": isDark ? "Switch to light mode" : "Switch to dark mode",
      "aria-pressed": isDark,
      className: "dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-100 p-2 rounded-lg border focus:ring-2 focus:ring-zinc-400"
    };
  }
}
