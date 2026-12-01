export class XpProgressWcagService {
  public getProgressAria(current: number, max: number) {
    return {
      role: "progressbar" as const,
      "aria-valuemin": 0,
      "aria-valuemax": max,
      "aria-valuenow": current,
      "aria-valuetext": `${current} of ${max} XP`,
      className: "transition-[width] motion-reduce:transition-none duration-300"
    };
  }
}
