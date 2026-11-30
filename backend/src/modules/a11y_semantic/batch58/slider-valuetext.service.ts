export class SliderValuetextService {
  public formatWagerValuetext(amount: number, unit = "XP"): string {
    const formatted = new Intl.NumberFormat("en-US").format(amount);
    return `${formatted} ${unit}`;
  }

  public getSliderAriaProps(value: number, min: number, max: number, unit = "XP") {
    return {
      role: "slider",
      "aria-valuemin": min,
      "aria-valuemax": max,
      "aria-valuenow": value,
      "aria-valuetext": this.formatWagerValuetext(value, unit)
    };
  }
}
