export class ButtonCursorDisabledService {
  public getDisabledClasses(disabled: boolean): string {
    if (!disabled) return "";
    return "disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none";
  }
}
