export interface SliderAriaProps {
  "aria-valuenow": number;
  "aria-valuemin": number;
  "aria-valuemax": number;
  "aria-valuetext": string;
}

export class SliderValuetextService {
  public getWagerSliderProps(value: number, min: number = 5, max: number = 500): SliderAriaProps {
    const clamped = Math.max(min, Math.min(max, value));
    const tier = clamped < 50 ? "Low Stake" : clamped < 200 ? "Medium Stake" : "High Stake";
    return {
      "aria-valuenow": clamped,
      "aria-valuemin": min,
      "aria-valuemax": max,
      "aria-valuetext": `$${clamped.toFixed(2)} wager (${tier})`
    };
  }
}
