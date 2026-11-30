export interface ThemeToggleProps {
  "aria-label": string;
  "aria-pressed": boolean;
  title: string;
}

export class ThemeToggleAriaService {
  public getThemeToggleProps(isDarkMode: boolean): ThemeToggleProps {
    return {
      "aria-label": isDarkMode ? "Switch to light theme" : "Switch to dark theme",
      "aria-pressed": isDarkMode,
      title: isDarkMode ? "Switch to light theme" : "Switch to dark theme"
    };
  }
}
