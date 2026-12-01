export interface MobileThemeToggleProps {
  type: "button";
  "aria-label": string;
  "aria-pressed": boolean;
  className: string;
}

export class ThemeToggleMobileService {
  public getButtonProps(isDark: boolean): MobileThemeToggleProps {
    return {
      type: "button",
      "aria-label": isDark ? "Switch to light theme" : "Switch to dark theme",
      "aria-pressed": isDark,
      className: "h-11 w-11 rounded-full flex items-center justify-center p-2.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-ring"
    };
  }
}
